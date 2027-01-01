/* Course: head injury and raised pressure. NICE NG232 (2023), Brain Trauma Foundation (2017, 2020), SIBICC tiers (2019). */
(window.COURSES = window.COURSES || {}).trauma = {n: 'Head injury and raised pressure', short: 'Head injury', lead: 'Eight lectures: how the head is injured, why pressure kills, who needs a CT and how to read it, and what to do in the first minutes and the first days.',
note: 'Rules follow NICE NG232 (2023), the Brain Trauma Foundation guidelines (2017, 2020) and the SIBICC steps (2019). We found no national Saudi rule for CT after head injury. Drugs and rules differ between countries and hospitals, so check your local guidance before you act.',
units: [
{n: 'Understand', d: 'Layers, vessels, forces and pressure.', l: [
 {t: 'Layers, vessels and how the head is injured', m: 11, g: ['Name the layers from scalp to brain and the bleed that belongs to each', 'Explain primary and secondary injury', 'Say why low oxygen and low blood pressure are the first enemies'],
  s: [
   {h: 'From outside to inside', v: {f: 'tb-scalp-sdh', cap: 'Real CT on the day of injury. Arrowhead: swollen scalp on the left. Arrow: a thin acute subdural under the bone.'}, p: `Every bleed is named after the layer where it lies. So learn the layers once: scalp, bone, dura, arachnoid, pia, brain. The [[three meninges::course.html#anat/11]] have their own lecture.

| Space | What bleeds | Shape on CT |
| Between bone and dura: **epidural** | Usually the middle meningeal artery | [[Lens::lab.html#trauma/ct/ct434]] |
| Between dura and arachnoid: **subdural** | Usually bridging veins | [[Crescent::lab.html#trauma/ct/ct61]] |
| Under the arachnoid: **subarachnoid** | Small surface vessels, or an aneurysm | [[White lines in the sulci::lab.html#trauma/ct/ct378]] |
| In the brain: **contusion** | Small vessels in bruised cortex | [[Bright spots::lab.html#trauma/ct/ct28]] |

A swollen scalp shows where the head was hit. Start your search there, then look at the opposite side.`, q: {q: 'A bleed between the bone and the dura is called', o: ['Epidural', 'Subdural', 'Subarachnoid', 'Intraventricular'], a: 'Epidural', w: 'Epidural means on top of the dura, so outside it. The dura is pushed away from the bone.'}},
   {h: 'The artery in the bone', v: {f: 'tb-mma-groove', cap: 'Real 3D CT of the inside of a skull. Dots: grooves of the middle meningeal artery. FS: where it enters. AB and PB: front and back branch. Grey arrow: the back groove beside a fracture.'}, p: `The **middle meningeal artery** enters the skull through the foramen spinosum. Then it runs in a groove on the inner side of the temporal bone, which is thin.

A fracture here can tear the artery. Arterial blood strips the dura off the bone, and the clot can grow within minutes to hours. See the artery itself on an [[angiogram::fig:tb-mma~Side view of the left external carotid artery. Green lines mark the middle meningeal artery.]].

**Bridging veins** go from the brain surface to the sagittal sinus. When the brain moves inside the skull, they stretch and tear. In older people the brain has shrunk, so the veins are longer and tear more easily. A small knock is enough.`},
   {h: 'Three ways to hurt a brain', v: {lab: 'trauma/ct/ct402', s: 14, cap: 'Contusions in the left frontal lobe. Scroll down: the scalp is swollen at the back on the right, the opposite side.'}, p: `1. **A blow.** The brain is bruised under the hit (**coup**) or on the opposite side, where it strikes the skull (**contrecoup**).
2. **A turn.** Fast rotation, as in a car crash, stretches long axons. They swell and break: [[diffuse axonal injury::fig:tb-axon-app~Tissue stained for a protein that piles up in damaged axons. Arrows: swollen axons.]].
3. **A hole.** A bullet, knife or broken bone goes through the dura. This is penetrating injury.

The frontal base and the tips of the temporal lobes are bruised most often, because the skull is rough there.`},
   {h: 'The second injury is the one you can stop', v: {f: 'tb-oedema', cap: 'The same person before (A) and after (B) severe brain swelling. The cause was critical illness, not trauma, but trauma can do the same.'}, p: `**Primary injury** happens in the first second. You cannot undo it.

**Secondary injury** follows in minutes to days: too little oxygen, low blood pressure, swelling, a growing clot, seizures, fever, low sodium, very low or very high carbon dioxide. This is where you make the difference.

! In the first minutes think of two numbers. Give oxygen, and keep the systolic pressure at **110 mmHg or more** (100 or more from age 50 to 69). One short period of low pressure harms an injured brain.`, q: {q: 'A man with a severe head injury has a blood pressure of 84/50. The most likely reason is', o: ['Blood loss somewhere else', 'The brain injury itself', 'Pain', 'Raised intracranial pressure'], a: 'Blood loss somewhere else', w: 'Raised ICP pushes the blood pressure up, not down. Look for bleeding in the chest, abdomen, pelvis, long bones and scalp.'}}],
  k: ['The name of a bleed tells you its layer.', 'Epidural: usually artery and fracture. Subdural: usually torn veins.', 'Look under the scalp swelling, then at the opposite side.', 'You cannot treat the primary injury. Prevent the second one: oxygen and blood pressure first.'],
  x: [{q: 'A 76-year-old bumps her head lightly and later has a subdural. Why is she at higher risk?', o: ['Her brain has shrunk and the bridging veins are stretched', 'Her skull is thicker and passes on more of the force', 'Her middle meningeal artery is wider and tears easily', 'Her CSF pressure is higher and pushes on the veins'], a: 'Her brain has shrunk and the bridging veins are stretched', w: 'Longer veins under tension tear with little force.'}, {q: 'CT shows a fracture of the temporal bone. Which vessel do you worry about?', o: ['Middle meningeal artery', 'Middle cerebral artery', 'Superficial temporal vein', 'Basilar artery'], a: 'Middle meningeal artery', w: 'It lies in a groove of this bone. Watch for an epidural haematoma.'}, {q: 'A driver has been in a coma from the moment of the crash. The CT is almost normal. The likely mechanism is', o: ['Rotation that tears axons', 'A torn middle meningeal artery', 'A slow venous leak', 'A blow to the face'], a: 'Rotation that tears axons', w: 'Coma from the first second with little on CT suggests diffuse axonal injury.'}],
  r: [['Carney et al. Guidelines for severe traumatic brain injury, 4th edition. Neurosurgery 2017', 'https://doi.org/10.1227/NEU.0000000000001432'], ['Santurro et al. Diffuse axonal injury. Int J Mol Sci 2025', 'https://doi.org/10.3390/ijms26167808'], ['Honta et al. Epidural haematoma from a mandibular fossa fracture. Cureus 2024', 'https://doi.org/10.7759/cureus.75023']]},
 {t: 'Pressure in a closed box', m: 12, g: ['Use the Monro-Kellie rule to explain why patients suddenly get worse', 'Calculate the perfusion pressure', 'Read the ICP pulse and spot a false reading'],
  s: [
   {h: 'Three things in a box', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'A large right subdural takes the space. The right ventricle is flat and the midline is pushed to the left.'}, p: `The adult skull does not stretch. Inside are **brain, blood and CSF**. If one grows, another must leave, or the pressure rises. This is the **Monro-Kellie rule**.

First CSF moves down into the spinal canal, and venous blood leaves the head. So a clot can grow for a while with little change in pressure. When this reserve is used up, a few more millilitres raise the pressure steeply.

That is why a patient talks, and then is unconscious an hour later. The clot need not grow suddenly. The room ran out.

Normal ICP in a lying adult is about **7 to 15 mmHg**.`},
   {h: 'The pressure that feeds the brain', v: {lab: 'trauma/icp/cpp', cap: 'Real recording. The perfusion pressure stays below 60 for an hour, because ICP is raised and the blood pressure is low.'}, p: `**Cerebral perfusion pressure (CPP) = mean arterial pressure minus ICP.**

Example: 80 minus 25 is 55 mmHg. That is too low.

| Value | Goal in severe injury |
| ICP | Treat above 22 mmHg |
| CPP | 60 to 70 mmHg |

A healthy brain keeps its blood flow steady over a wide range of pressures (**autoregulation**). An injured brain may lose this. Then flow simply follows pressure.

Pushing CPP above 70 with a lot of fluid and vasopressors is not better: it can harm the lungs.`, q: {q: 'Mean arterial pressure 72, ICP 30. What is the CPP, and is it enough?', o: ['42 mmHg, too low', '102 mmHg, too high', '51 mmHg, enough', '72 mmHg, enough'], a: '42 mmHg, too low', w: '72 minus 30 is 42. Both sides need treatment: lower the ICP and raise the arterial pressure.'}},
   {h: 'Read the pulse of the ICP', v: {lab: 'trauma/icp/p2', cap: 'Real recording at a mean of 26 mmHg. The second peak (P2) is the tallest in every beat.'}, p: `Each heartbeat makes a small wave in the ICP with three peaks. In a relaxed brain [[P1 is the highest::lab.html#trauma/icp/normal]].

When the brain gets stiff, **P2 rises above P1**. Later the peaks melt into [[one round wave::lab.html#trauma/icp/round]]. The shape warns you that the reserve is gone.

Slow waves matter too. A **plateau wave** (Lundberg A wave) is a rise to a high level that lasts for minutes. In our [[plateau-like example::lab.html#trauma/icp/plateau]] the CPP falls and the pulse gets wider.`, tool: {n: 'Try it: the pressure monitor', d: 'Compare the normal and the stiff pulse of the same patient, then test yourself.', h: 'lab.html#trauma/icp'}},
   {h: 'When the number lies', v: {lab: 'trauma/icp/step', cap: 'Real recording. Wild spikes, then a jump of more than 40 mmHg with a smaller pulse. The arterial pressure does not change.'}, p: `The sensor sits in the [[ventricle or in the brain::fig:tb-icp-sensors~A drawing from a paper: places for a pressure sensor. Blue: in the ventricle. Green: in the brain. Orange: a bolt under the dura. Purple: outside the dura.]]. It can slip, get blocked or be moved by accident. Signs of a false reading:

- a vertical jump, or values below zero
- a flat line with a small pulse
- nothing else changes: pupils, blood pressure, GCS

! Look at the patient first, then at the sensor and the line. If you are not sure, treat it as real until you know.`},
   {h: 'What the body does', v: {f: 'tb-slit', cap: 'Severe swelling: no visible ventricle and no sulci (A), basal cisterns gone (B). This followed a cardiac arrest, not trauma.'}, p: `Early signs of raised ICP: headache that is worse when lying down, vomiting, sleepiness. A falling GCS is the most useful sign.

**Cushing triad:** high blood pressure, slow pulse, irregular breathing. The brainstem is in danger. It is a **late** sign, so never wait for it.

The swelling itself has two main kinds. In **vasogenic** oedema the vessels leak into the white matter. In **cytotoxic** oedema the cells swell because they lack energy. After trauma both occur.`}],
  k: ['The skull is a closed box: brain, blood, CSF.', 'First the reserve hides the clot, then the pressure shoots up.', 'CPP = mean arterial pressure minus ICP. Goal 60 to 70 mmHg.', 'P2 above P1 means a stiff brain.', 'Cushing triad is late. Act on the falling GCS.'],
  x: [{q: 'An ICP trace jumps from 9 to 52 mmHg within a second. The pulse becomes smaller. Pupils and blood pressure do not change. What do you think of first?', o: ['A sensor problem', 'A plateau wave', 'Uncal herniation', 'A large new clot'], a: 'A sensor problem', w: 'Real rises take longer and the pulse gets wider. Still examine the patient at once.'}, {q: 'Why can a small extra bleed cause sudden coma?', o: ['The reserve is used up', 'Blood is toxic to the cortex', 'The skull becomes smaller', 'CSF production doubles'], a: 'The reserve is used up', w: 'On the steep part of the curve a little volume raises the ICP a lot.'}, {q: 'ICP is 24 and mean arterial pressure is 65. What do you correct?', o: ['Both', 'Only the ICP', 'Only the arterial pressure', 'Neither'], a: 'Both', w: 'CPP is 41. ICP is above 22 and the arterial pressure is too low.'}],
  r: [['Harary et al. Intracranial pressure monitoring: review. Sensors 2018', 'https://doi.org/10.3390/s18020465'], ['Kim et al. Autoregulatory indices during treatment for traumatic brain injury (CHARIS data). J Clin Monit Comput 2016', 'https://doi.org/10.1007/s10877-015-9779-3'], ['Carney et al. Guidelines for severe traumatic brain injury. Neurosurgery 2017', 'https://doi.org/10.1227/NEU.0000000000001432']]}]},

{n: 'Diagnose', d: 'First minutes, who to scan, and what the scan shows.', l: [
 {t: 'The first ten minutes', m: 13, g: ['Work in the right order: ABC, GCS, pupils', 'Score and write the GCS correctly, also with a breathing tube', 'Decide who needs a CT and how fast'],
  s: [
   {h: 'ABC before the brain', v: {f: 'tb-raccoon', cap: 'Real photograph, two days after a fall on the back of the head: bruises round both eyes. The CT showed an occipital fracture into the skull base.'}, p: `1. **Airway** with the neck held still. Assume a neck injury until it is excluded.
2. **Breathing:** give oxygen, avoid low and high carbon dioxide.
3. **Circulation:** stop the bleeding, correct low pressure.
4. **Disability:** GCS, pupils, movement of all four limbs, **glucose**.
5. **Exposure:** scalp, ears, nose, spine. Keep the patient warm.

**Intubate** if GCS is 8 or less, if the patient cannot protect the airway, or if breathing fails.

! Look for four signs of a skull base fracture: panda eyes, bruise behind the ear (Battle sign), blood behind the eardrum, clear fluid from nose or ear. With any of them, put no tube through the nose.`},
   {h: 'The Glasgow Coma Scale', v: {lab: 'trauma/ct/ct107', s: 14, show: 1, cap: 'A CT with severe mixed injury. Such a picture usually goes with a low GCS, but this dataset does not record it. Always score the person, not the scan.'}, p: `Score the **best** response in three groups: eyes 1 to 4, voice 1 to 5, movement 1 to 6. The lowest total is 3, not 0.

| Total | Name |
| 13 to 15 | Mild |
| 9 to 12 | Moderate |
| 8 or less | Severe |

Write the parts, for example **E3 V4 M6**. Movement tells you most about the outcome.

**With a tube in the throat** nobody can speak. Do not write V1, because that would mean "tested, no answer". Write **V not testable** (many write "VT"): E2 VT M5. Give no total. Do the same for eyes that are swollen shut.

Repeat it. A **trend** is worth more than one number.`, q: {q: 'A ventilated man opens his eyes to speech and obeys. How do you write it?', o: ['E3 VT M6', 'E3 V1 M6 = 10', 'E4 V5 M6 = 15', 'GCS 9'], a: 'E3 VT M6', w: 'The voice cannot be tested because of the tube. V1 would give a false low total.'}, tool: {n: 'Try it: score ten patients', d: 'Choose "Practise on patients" and check your score group by group.', h: 'lab.html#trauma/gcs'}},
   {h: 'The pupils', v: {f: 'tb-blown-pupil', cap: 'Real patient after a head injury: drooping right lid (a), wide right pupil that does not react (b), normal left pupil (c). He was fully awake.'}, p: `Check size, equality and reaction to light.

**One wide pupil that does not react, in a patient who is getting sleepy**, means that the temporal lobe presses on the [[third nerve::anat.html#body/cn/tr:CNIII]]. This is an emergency. The clot is usually on the **same side** as the pupil.

The man in the picture teaches the exception. He was awake, with GCS 15 and no large clot: here the nerve itself was hurt. A direct blow to the eye can also widen a pupil. An awake patient is not herniating, but still needs a scan.

**GCS-P** is GCS minus the number of pupils that do not react (0, 1 or 2). It predicts the outcome better than GCS alone.`},
   {h: 'Who needs a CT? Adults', v: {lab: 'trauma/ct/ct137', s: 14, v: 2, cap: 'Bone view: a thin dark line crosses the right frontal bone. Switch to Blood and scroll down to see the small clot behind it.'}, p: `**NICE, age 16 or older. Within 1 hour if any one is present:**

- GCS 12 or less at the first check, or under 15 two hours after the injury
- suspected open or depressed fracture, or any sign of a skull base fracture
- seizure, or focal deficit
- more than one vomit

**Within 8 hours** after loss of consciousness or a memory gap, plus one of: age 65 or over, bleeding disorder, dangerous mechanism, more than 30 minutes of lost memory before the injury.

**On an anticoagulant or antiplatelet drug** (not aspirin alone) and nothing else: **consider** a CT within 8 hours.

The **Canadian CT Head Rule** is for GCS 13 to 15 after loss of consciousness, amnesia or confusion. It is not for people under 16, in pregnancy, on anticoagulants or with a bleeding disorder, after a seizure, or with a focal deficit.`, d: `**Canadian rule, high risk:** GCS under 15 at two hours, suspected open or depressed fracture, sign of a skull base fracture, 2 or more vomits, age 65 or over. **Medium risk:** 30 minutes or more of memory lost before the impact, dangerous mechanism.

In the first study of 3121 patients the high-risk items found every patient who needed neurosurgery.`, tool: {n: 'Try it: CT or not?', d: 'Tick the findings and see what NICE and the Canadian rule say.', h: 'lab.html#trauma/rule'}},
   {h: 'Children are different', v: {f: 'tb-infant-fx', cap: 'Real 3D CT of a boy of 10 months, seen from two sides. Arrowheads: several fractures. The story was a fall from a couch.'}, p: `**Under 16, CT within 1 hour if any one:** possible inflicted injury, seizure, first GCS under 14 (under 15 in a baby), GCS under 15 at two hours, suspected fracture or tense fontanelle, sign of a skull base fracture, focal deficit, or in a baby a mark of more than 5 cm on the head.

**Count these:** unconscious for over 5 minutes, drowsy, 3 or more vomits, dangerous mechanism, memory gap over 5 minutes, bleeding disorder. **Two or more:** CT within 1 hour. **Only one:** watch for at least 4 hours from the injury.

**PECARN** works the other way. It finds children with a very low risk who need **no** CT.

! Ask every time: does the story fit the age and the injury? A baby who cannot roll does not roll off a bed.`, q: {q: 'A boy of 6 vomited three times after a fall from a low wall. Nothing else. What does NICE advise?', o: ['Observe for at least 4 hours', 'CT within one hour', 'CT within eight hours', 'Go home now'], a: 'Observe for at least 4 hours', w: 'One item from the counting list. If he vomits again or gets drowsy, scan him within the hour.'}}],
  k: ['Airway, oxygen and blood pressure come before the scan.', 'Write E, V and M, and "VT" with a tube.', 'A wide fixed pupil in a sleepy patient is an emergency.', 'Adults: one item from the first list means CT within 1 hour.', 'In children always check that the story fits.'],
  x: [{q: 'A woman of 30 fell from a horse. She was unconscious for a minute and cannot remember the last 45 minutes before the fall. GCS 15, no vomiting. CT?', o: ['Yes, within 8 hours of the injury', 'No CT', 'Yes, but only after a skull X-ray', 'Only if she vomits'], a: 'Yes, within 8 hours of the injury', w: 'Loss of consciousness plus more than 30 minutes of memory lost before the injury.'}, {q: 'A drunk man has GCS 13 after a fall. Two hours later it is still 13. What do you do?', o: ['CT within the hour', 'Wait until he is sober', 'Give glucose and send him home', 'Observe until the morning'], a: 'CT within the hour', w: 'GCS under 15 at two hours is enough. Never blame alcohol before you have a scan.'}, {q: 'GCS is E1 V1 M4 and one pupil does not react. What is the GCS-P?', o: ['5', '6', '7', '4'], a: '5', w: 'GCS is 6. Subtract 1 for one pupil that does not react.'}],
  r: [['NICE. Head injury: assessment and early management (NG232). 2023', 'https://www.nice.org.uk/guidance/ng232'], ['Stiell et al. The Canadian CT Head Rule. Lancet 2001', 'https://doi.org/10.1016/S0140-6736(00)04561-X'], ['Kuppermann et al. Children at very low risk after head trauma (PECARN). Lancet 2009', 'https://doi.org/10.1016/S0140-6736(09)61558-0'], ['Brennan et al. The GCS-Pupils score. J Neurosurg 2018', 'https://doi.org/10.3171/2017.12.JNS172780']]},
 {t: 'Reading a trauma CT step by step', m: 13, g: ['Use the three windows', 'Follow the same order every time', 'Recognise the signs of raised pressure on CT'],
  s: [
   {h: 'Know the normal one first', v: {lab: 'trauma/ct/ct47', s: 7, cap: 'A real normal CT. The dark star in the middle is the CSF around the midbrain. Scroll up and down.'}, p: `On a CT the patient's **right is on your left**. Bone and fresh blood are white, brain is grey, CSF is dark, air is black.

Scroll through a normal scan until you know these landmarks:

- the [[cisterns round the midbrain::lab.html#trauma/ct/ct47]]
- the ventricles, the same on both sides
- the falx, straight in the middle
- the sulci, which reach the bone everywhere

**White but harmless:** calcium in the choroid plexus and the pineal gland. It sits in typical places, usually on both sides.`},
   {h: 'Three windows', v: {lab: 'trauma/ct/ct379', s: 15, v: 1, cap: 'Blood view: a grey band separates from the white bone on the right. Now switch to Brain: clot and bone melt together.'}, p: `The same slice can be shown in different grey scales. Always look at all three.

| Window | Good for |
| Brain | Swelling, contusions, shift, cisterns |
| Blood (wider) | Thin clots beside the bone |
| Bone | Fractures, air |

The scan here is the reason for the rule. In the Brain window the skull on the right only looks thick. In the Blood window you see a subdural along the whole side.`, q: {q: 'Why is a thin subdural missed in the Brain window?', o: ['Clot and bone are both shown as white', 'Fresh blood is dark on CT', 'The window hides the skull', 'The clot moves during the scan'], a: 'Clot and bone are both shown as white', w: 'The narrow brain window makes everything above a certain density white. A wider window separates the two.'}},
   {h: 'The same order every time', v: {lab: 'trauma/ct/ct28', s: 5, cap: 'Practise the order here: small bright spots at the left frontal base, swollen scalp on the left. Then use Bone two slices higher.'}, p: `1. **Scalp:** where is the swelling?
2. **Blood:** round the brain, in the sulci, in the brain, in the ventricles.
3. **Brain:** dark swelling, lost border between grey and white matter.
4. **Cisterns:** open, narrow or gone?
5. **Ventricles:** the same on both sides?
6. **Midline:** straight or shifted?
7. **Bone:** fractures, air inside the skull, fluid in the sinuses and the mastoid.

Finish all seven, even if you find something at step 2. **The second finding is the one that people miss.** In this scan the [[bone has a step::lab.html#trauma/ct/ct28]] on the same side as the contusions.`, tool: {n: 'Try it: twelve real scans', d: 'Read each scan with the seven steps, then press "Show the finding".', h: 'lab.html#trauma/ct'}},
   {h: 'Signs of high pressure', v: {lab: 'trauma/ct/ct61', s: 8, cap: 'The cisterns round the midbrain are almost gone. The left temporal horn is wide, because its way out is blocked.'}, p: `Look for these four:

- **cisterns narrow or gone**, the most important one
- **sulci gone**, on one side or on both
- **midline shift**: measure from the falx line to the septum between the ventricles. More than **5 mm** is a reason to think of surgery
- **one ventricle squeezed, the other one wide**

A CT that looks calm does **not** exclude raised pressure. A low GCS counts more than a nice picture.`, q: {q: 'Which finding on CT worries you most?', o: ['No cisterns round the midbrain', 'Calcium in both choroid plexuses', 'Wide sulci on both sides', 'Swollen scalp'], a: 'No cisterns round the midbrain', w: 'The space round the brainstem is used up. Herniation is near or has started.'}},
   {h: 'Traps', v: {lab: 'trauma/ct/ct86', s: 17, cap: 'The clot on the right is nearly as grey as brain. The clue: sulci on the left only, and the midline has moved.'}, p: `- **Clot as grey as brain.** Weeks after the bleed, or in severe anaemia. Compare the sulci of both sides.
- **Both sides affected.** The midline stays straight. Suspect it when an old person has [[no sulci at all::fig:tb-csdh~Chronic subdurals: on the right side (A) and on both sides (B).]].
- **Old brain, much room.** In [[atrophy::fig:tb-ct-atrophy~Wide sulci and ventricles from atrophy.]] a large clot may cause few symptoms.
- **Suture or fracture?** A suture is a zigzag, in a known place, on both sides. A [[fracture::fig:tb-linear-fx~Real 3D CT: a long straight fracture line in the frontal bone.]] is a straight sharp line.`}],
  k: ['Right is left. Fresh blood is white.', 'Three windows: Brain, Blood, Bone.', 'Same seven steps every time, and do not stop at the first finding.', 'Lost cisterns are the most worrying sign.', 'Missing sulci on one side: search for a grey clot.'],
  x: [{q: 'An old man is confused. CT: no white blood, but the sulci on the left are missing and the midline is moved to the right. What do you suspect?', o: ['A grey subdural on the left', 'Normal ageing', 'A right epidural', 'Calcium in the falx'], a: 'A grey subdural on the left', w: 'Something on the left takes up space. Look for a layer between brain and bone.'}, {q: 'You find a small contusion. What is the next step?', o: ['Finish all steps, bone window included', 'Report the contusion and stop', 'Order an MRI at once', 'Repeat the CT with contrast'], a: 'Finish all steps, bone window included', w: 'Injuries come together. A second finding is easily missed.'}, {q: 'A straight dark line runs across the parietal bone on one side only. The scalp above it is swollen. This is', o: ['A fracture', 'A suture', 'A vessel groove on both sides', 'An artefact of movement'], a: 'A fracture', w: 'Straight, one-sided and under a swelling. Sutures are zigzag lines and match on both sides.'}],
  r: [['Bustamante et al. CT signs of intracranial hypertension. Crit Care Sci 2026', 'https://doi.org/10.62675/2965-2774.20260027'], ['Chilamkurthy et al. Deep learning for head CT, with the CQ500 scans. Lancet 2018', 'https://doi.org/10.1016/S0140-6736(18)31645-3'], ['NICE. Head injury (NG232). 2023', 'https://www.nice.org.uk/guidance/ng232']]},
 {t: 'Epidural and subdural haematoma', m: 13, g: ['Tell epidural from subdural on CT and at the bedside', 'Judge the age of a subdural by its grey', 'Know the sizes that mean surgery'],
  s: [
   {h: 'Epidural: the lens', v: {lab: 'trauma/ct/ct434', s: 16, show: 1, cap: 'A large right epidural haematoma: a bright lens with sharp edges. The thin line on its inner side is the dura.'}, p: `Blood collects between bone and dura. The dura sticks firmly to the skull at the sutures, so the clot usually stops there and bulges inwards. That makes a **lens**.

It usually comes from the middle meningeal artery, or from the broken bone itself. Search for a fracture next to it, as in this [[small frontal epidural::lab.html#trauma/ct/ct137]] and in this [[temporal one::fig:tb-fx-edh~A: epidural in the right temporal region. B: bone window with the fracture at the same place (arrow).]].

A **swirl** of dark and bright inside the clot suggests that it is [[still bleeding::fig:tb-edh-swirl~Right epidural with mixed density, called the swirl sign (arrow). Arrowhead: skull opening from an earlier operation on the left.]].`},
   {h: 'Talk, then coma', v: {f: 'tb-edh', cap: 'Real CT: epidural on the left at the back. Solid arrow: small air bubble. Dotted arrow: squeezed ventricle. The cause was a pressure cooker explosion.'}, p: `Typical story: a young person is hit on the side of the head, is unconscious for a short time, wakes up and seems well. This is the **lucid interval**. Later come headache, vomiting, sleepiness, a wide pupil and coma.

Many patients do **not** have this story. Some never lose consciousness, others never wake up. So a patient who is well now may still have it, and so may one who never woke up.

! Tell the family exactly this: "He is well now. If he becomes sleepy, vomits or has a worse headache, come back at once."`, q: {q: 'A boy hit by a ball was well for two hours. Now he is hard to wake and his left pupil is wide. Where is the clot most likely?', o: ['On the left', 'On the right', 'In the brainstem', 'In the cerebellum'], a: 'On the left', w: 'The wide pupil is usually on the side of the clot. The weak arm and leg are usually on the other side.'}},
   {h: 'Acute subdural: the crescent', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'A thick right acute subdural along the whole hemisphere, with severe shift to the left.'}, p: `Blood collects between dura and arachnoid. Nothing stops it there, so it spreads over the hemisphere as a **crescent** and crosses sutures. It does not cross the midline, because the falx is in the way.

It needs more force than an epidural, and the brain beneath is often bruised as well. That is why the outcome is worse.

See also [[another large one::fig:tb-asdh~Large right acute subdural with shift to the left (arrow). Both pupils were 8 mm and fixed.]]. Even a [[thin acute subdural::lab.html#trauma/ct/ct379]] can go with severe swelling. Judge the shift, not only the thickness of the clot.`},
   {h: 'The grey changes with time', v: {lab: 'trauma/ct/ct155', s: 10, show: 1, cap: 'A left subdural that is mostly darker than brain. Two of three radiologists called it chronic.'}, p: `| Age | Colour next to brain |
| Acute (days) | [[White::lab.html#trauma/ct/ct61]] |
| Subacute (weeks) | [[Grey like brain::lab.html#trauma/ct/ct86]]: easy to miss |
| Chronic (many weeks) | [[Dark::lab.html#trauma/ct/ct155]] |
| New on old | [[Dark with a white layer::fig:tb-sdh-aoc~Left subdural, 16 mm, with a brighter layer at the back: acute on chronic.]] |

**Chronic subdural** is more than old blood. A membrane grows around it, with fragile new vessels that leak again and again. So it slowly gets bigger.

Think of it in older people, and with anticoagulants, alcohol or many falls. It copies stroke, dementia and depression: confusion, unsteady walking, a weak arm, headache. The injury may be small or forgotten: ask the family.`, q: {q: 'A man of 80 has been confused and unsteady for a month. CT: a dark crescent on the left with shift. This is', o: ['A chronic subdural', 'An acute epidural', 'Normal ageing', 'An old stroke'], a: 'A chronic subdural', w: 'Dark, crescent-shaped and pushing. Brain that has shrunk leaves room but does not push.'}},
   {h: 'Who needs an operation?', v: {f: 'tb-edh-op', cap: 'Real operation. a: the bone is open and shows no fracture. b: the clot, with the bleeding from the middle meningeal artery.'}, p: `| Clot | Operate if |
| Epidural | Over 30 mL, whatever the GCS. Coma with unequal pupils: at once |
| Acute subdural | Thicker than 10 mm **or** shift over 5 mm, whatever the GCS |

A **small epidural** may be watched in a neurosurgical centre only if everything is true: under 30 mL, thinner than 15 mm, shift under 5 mm, GCS over 8 and no focal sign. Scan again soon.

A **small subdural in coma** still needs surgery if GCS has dropped by 2 or more, the pupils are unequal or fixed, or ICP is over 20.

**Chronic subdural with symptoms:** drainage, usually through burr holes. Closing the middle meningeal artery from inside (**embolisation**) in addition to surgery lowered repeat operations from 11 to 4 of 100 in one trial; in another the difference was not clear. **Dexamethasone** gave fewer good outcomes than placebo.`, tool: {n: 'Try it: test yourself', d: 'Twelve scans in random order, epidural and subdural among them.', h: 'lab.html#trauma/ct/test'}}],
  k: ['Epidural: lens, stops at sutures, look for a fracture.', 'Subdural: crescent, crosses sutures, brain often injured too.', 'A lucid interval helps only when it is present.', 'White, grey, dark: a subdural gets darker with time.', 'Acute subdural over 10 mm or shift over 5 mm: surgery.'],
  x: [{q: 'Acute subdural, 8 mm thick, shift 7 mm, GCS 12. What do the surgical guidelines say?', o: ['Operate, because the shift is over 5 mm', 'Watch, because it is under 10 mm', 'Watch, because GCS is over 8', 'Give dexamethasone'], a: 'Operate, because the shift is over 5 mm', w: 'One of the two sizes is enough, whatever the GCS.'}, {q: 'Epidural of 12 mL, 9 mm thick, no shift, GCS 15, no focal sign. What is right?', o: ['Admit to a neurosurgical centre and repeat the CT', 'Send home with advice', 'Emergency craniotomy in every case', 'Lumbar puncture'], a: 'Admit to a neurosurgical centre and repeat the CT', w: 'All conditions for watching are met. It can still grow, so he must be near an operating theatre.'}, {q: 'A bright collection runs along the whole right hemisphere and crosses the coronal suture. It is', o: ['Subdural', 'Epidural', 'Subarachnoid', 'Inside the brain'], a: 'Subdural', w: 'Sutures stop most epidurals but not subdurals.'}],
  r: [['Bullock et al. Surgical management of acute epidural hematomas. Neurosurgery 2006', 'https://pubmed.ncbi.nlm.nih.gov/16710967/'], ['Bullock et al. Surgical management of acute subdural hematomas. Neurosurgery 2006', 'https://pubmed.ncbi.nlm.nih.gov/16710968/'], ['Hutchinson et al. Dexamethasone for chronic subdural hematoma. N Engl J Med 2020', 'https://doi.org/10.1056/NEJMoa2020473'], ['Davies et al. Middle meningeal artery embolization (EMBOLISE). N Engl J Med 2024', 'https://doi.org/10.1056/NEJMoa2313472']]},
 {t: 'Contusions, axons, blood in the sulci and broken bones', m: 14, g: ['Recognise contusions and know that they grow', 'Suspect diffuse axonal injury when CT and coma do not match', 'Manage a skull base fracture and a CSF leak'],
  s: [
   {h: 'Contusions', v: {f: 'tb-contusion', cap: 'Real CT after trauma: bleeding contusions in both frontal lobes, with a dark rim of swelling.'}, p: `A contusion is a bruise of the cortex. On CT it is a group of bright spots with a dark rim. The classic places are the **base of the frontal lobes** and the **tips of the temporal lobes**, as in this [[real scan::lab.html#trauma/ct/ct28]].

**They grow** in the first hours to days: more blood, more swelling. A patient with a small contusion can get worse tomorrow. So admit, repeat the GCS, and scan again if anything changes.

A swollen **temporal** contusion is the most dangerous one, because it lies right beside the brainstem.

Frontal contusions change behaviour: restless, rude, or silent. Do not call it a bad character.`, q: {q: 'A man with a small temporal contusion had GCS 15 yesterday. Now he is 13. What do you do?', o: ['Repeat the CT now', 'Wait for the ward round', 'Give a sleeping tablet', 'Send him home'], a: 'Repeat the CT now', w: 'Contusions grow. A drop in GCS always needs an explanation, and a temporal lesion leaves little time.'}},
   {h: 'Diffuse axonal injury', v: {f: 'tb-dai-swi', cap: 'MRI, SWI sequence: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).'}, p: `Fast rotation tears axons deep in the brain. The patient is in coma **from the first second**, and the CT may look almost normal: the scan is better than the patient.

Typical places: border of grey and white matter, [[corpus callosum::fig:tb-dai-flair~FLAIR: bright lesion in the corpus callosum (A), and lesions at the back of the midbrain and in the cortex (B).]], back of the upper brainstem.

See the dots also in a [[second patient::fig:tb-dai-swi2~SWI: many dark spots at the border of grey and white matter, a large one in the corpus callosum. The authors call it grade 3.]].

| Grade | Where |
| 1 | White matter of the hemispheres |
| 2 | Also the corpus callosum |
| 3 | Also the brainstem |

**MRI with SWI** shows it best. A higher grade means a longer coma and a worse outcome on average, but one scan cannot decide the future of one person.

Before you accept this diagnosis, exclude low oxygen, low pressure, low glucose, drugs and [[seizures without movement::course.html#epi/11]].`},
   {h: 'Blood in the sulci', v: {lab: 'trauma/ct/ct378', s: 9, show: 1, cap: 'Widespread subarachnoid blood: white cisterns and fissures. The dataset does not say if it came from trauma or from an aneurysm.'}, p: `Trauma is the most common cause of subarachnoid blood. Usually it is a [[thin white line in a few sulci::lab.html#trauma/ct/ct402]] near the injury, sometimes in the [[Sylvian fissure::fig:tb-tsah~A girl of 12 after trauma: white blood in the right Sylvian fissure and along the tentorium, contusion in the right temporal lobe.]].

If the blood is thick and lies mainly in the **basal cisterns**, ask what came first. Did the aneurysm burst, and then the patient fell or crashed? Then do a **CT angiogram**.

Ask witnesses: headache or collapse **before** the fall? More on aneurysms in the [[haemorrhage lecture::course.html#stroke/8]].`, q: {q: 'A driver hit a wall. CT shows thick blood in the basal cisterns and no contusion. Next?', o: ['CT angiogram for an aneurysm', 'Nothing, it is traumatic', 'Lumbar puncture', 'MRI next week'], a: 'CT angiogram for an aneurysm', w: 'The pattern fits a burst aneurysm that caused the crash.'}},
   {h: 'Fractures of the vault', v: {f: 'tb-depressed-fx', cap: 'Real CT: the left frontal bone is broken and pushed inwards, with bleeding and swelling behind it.'}, p: `- **Linear:** a [[line::fig:tb-linear-fx~Real 3D CT of a long line fracture in the frontal bone.]]. The bone itself needs no treatment. It tells you to look for an epidural.
- **Depressed:** a piece is pushed in. It can tear the dura and irritate the cortex. Ask neurosurgery.
- **Open:** the wound goes down to the fracture. Risk of infection: clean, close, check tetanus.
- **Ping-pong fracture:** a [[dent without a break line::fig:tb-pingpong~3D CT (star) and bone window (arrow): a dent in the right parietal bone.]] in a baby, because the bone is soft.

Do not push on the wound to test for a fracture, and do not pull out an object that is stuck in the skull.`},
   {h: 'Fractures of the skull base', v: {f: 'tb-temporal-fx', cap: 'Bone windows of two patients. A: a fracture along the temporal bone. B: a fracture across it (arrows).'}, p: `Clinical signs can be missing at first: bruises take hours. Look for blood behind the eardrum, hearing loss, a weak face, loss of smell, double vision, and clear fluid.

**CSF leak.** Clear fluid that drips when the patient bends forward. **Beta-2 transferrin** in the fluid proves that it is CSF. Many leaks close without surgery with rest and the head up. If it goes on for more than some days, ask the surgeons about repair. Antibiotics to prevent meningitis are **not** clearly useful. Teach the signs of [[meningitis::course.html#infect/2]].

A fracture near the [[clivus::fig:tb-clivus-fx~Fracture of the clivus (white arrows), side view and axial.]] (here in [[3D::fig:tb-skullbase-3d~The same skull base from above. Black arrowheads: fracture. Red arrowheads: narrowed jugular foramina.]]) or the carotid canal needs a CT angiogram of the neck vessels.

**Air inside the skull** means a hole to the sinuses, the ear or the outside. Much air under pressure pushes the frontal lobes apart: the [[Mount Fuji sign::fig:tb-mount-fuji~Tension pneumocephalus: air over both frontal lobes (A), and shift (B).]].

! With these signs: no tube through the nose, no nose blowing.`}],
  k: ['Contusions sit at the frontal base and temporal tip, and they grow.', 'Coma from the start with a calm CT: diffuse axonal injury, best seen on SWI.', 'Thick blood in the basal cisterns: exclude an aneurysm.', 'A fracture tells you where to search for a clot.', 'Clear fluid from nose or ear is CSF until proven otherwise.'],
  x: [{q: 'MRI after a crash: black dots in the lobes, the corpus callosum and the midbrain. Which grade?', o: ['Grade 3', 'Grade 1', 'Grade 2', 'It cannot be graded'], a: 'Grade 3', w: 'The brainstem is involved.'}, {q: 'Two days after a fall, watery fluid drips from a woman\'s nose when she leans forward. Best test?', o: ['Beta-2 transferrin in the fluid', 'Glucose stick only', 'Nasal swab for viruses', 'Blood count'], a: 'Beta-2 transferrin in the fluid', w: 'It is specific for CSF. Glucose can also be found in nasal fluid.'}, {q: 'A man with a small frontal contusion wants to go home after four hours. GCS 15. Your advice?', o: ['Stay, because it can grow', 'Go home, as GCS is 15', 'Go home with a tablet', 'Craniotomy tonight'], a: 'Stay, because it can grow', w: 'The risk is highest in the first hours to days.'}],
  r: [['Santurro et al. Diffuse axonal injury. Int J Mol Sci 2025', 'https://doi.org/10.3390/ijms26167808'], ['Adhikari et al. Delayed-onset diffuse axonal injury. Ann Med Surg 2025', 'https://doi.org/10.1097/MS9.0000000000003447'], ['Post-traumatic CSF leaks: review. Cureus 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12398667/'], ['NICE. Head injury (NG232). 2023', 'https://www.nice.org.uk/guidance/ng232']]}]},

{n: 'Manage', d: 'Lower the pressure, prevent harm, plan what comes after.', l: [
 {t: 'Herniation and treating raised pressure', m: 14, g: ['Recognise herniation at the bedside and act within minutes', 'Treat raised ICP step by step', 'Use tranexamic acid and reversal drugs correctly'],
  s: [
   {h: 'When the brain moves', v: {f: 'tb-herniation', cap: 'Real CT: left subdural (dashed line), shift (arrow) and herniation of the temporal lobe. This bleed was spontaneous, but the mechanics are the same.'}, p: `Pressure pushes brain through any opening.

| Type | What you see |
| **Uncal**: temporal lobe over the tentorium | Wide pupil on the same side, coma, weakness usually on the other side |
| **Central**: both sides down | Small, then fixed pupils, abnormal flexion, then extension |
| **Subfalcine**: under the falx | Shift on CT, weak leg |
| **Tonsillar**: into the foramen magnum | Breathing stops |

The [[third nerve::anat.html#body/cn/tr:CNIII]] runs along the edge of the tentorium, so the pupil warns first.

**False side:** sometimes the midbrain is pushed against the opposite edge. Then the weakness is on the **same** side as the clot (Kernohan notch), as in the patient in the picture. Trust the pupil more than the arm.`, d: `Herniation can squeeze the posterior cerebral artery and cause an [[occipital infarct::scan:pca]]. Small bleeds in the middle of the brainstem ([[Duret haemorrhage::fig:tb-duret~Before (A) and after (B) removal of an epidural: a new bleed in the brainstem.]]) are a bad sign, but [[this patient recovered::fig:tb-duret-mri~MRI: Duret bleeds in the midbrain (top) and pons (bottom). The person became independent again.]].`},
   {h: 'The first five minutes', v: {lab: 'trauma/icp/plateau', cap: 'Real recording: ICP climbs, CPP falls to about 60. In such minutes simple steps count.'}, p: `Wide pupil, falling GCS or Cushing triad: treat **before** the scan.

1. **Head up 30 degrees**, neck straight, nothing tight round the neck.
2. **Airway**, 100% oxygen, normal carbon dioxide. Treat pain and agitation.
3. **Blood pressure**: systolic 110 or more.
4. **Hypertonic saline** or **mannitol 0.25 to 1 g/kg**. Avoid mannitol if the pressure is low, because it makes the patient lose fluid.
5. **Short hyperventilation** only for active herniation, as a bridge to surgery. Low carbon dioxide narrows the vessels: less pressure, but also less blood for the brain.
6. **Call neurosurgery** and scan.

! No steroids. High-dose methylprednisolone increased deaths in head injury.`, q: {q: 'Why is long, strong hyperventilation harmful?', o: ['It cuts the blood flow to the brain', 'It raises the ICP at once', 'It opens the skull sutures', 'It lowers the blood sodium'], a: 'It cuts the blood flow to the brain', w: 'Low carbon dioxide narrows the vessels. That lowers ICP, but starves the brain. Use it briefly while the patient is on the way to surgery.'}},
   {h: 'In intensive care: go up the steps', v: {f: 'tb-icp-open', cap: 'Real operation for a subdural with the ICP measured at each step. It fell from about 45 mmHg before surgery to 9 after the clot was out.'}, p: `An ICP sensor is advised in patients who can be saved, with GCS 3 to 8 and an abnormal CT. Goal: ICP 22 or less, CPP 60 to 70.

| Step | Add |
| **Basic care, for all** | Head up, sedation, no fever, no low sodium |
| **Tier 1** | More sedation, hypertonic saline or mannitol, drain CSF, PaCO2 35 to 38 |
| **Tier 2** | PaCO2 32 to 35, muscle relaxant, test a higher blood pressure |
| **Tier 3** | Barbiturate coma, craniectomy, cooling to 35 to 36 °C |

Before every step ask: is the number true? Is there a new clot? Repeat the CT.

You may skip a tier. If a clot can be removed, remove it. Do not treat its pressure with drugs for hours.`, tool: {n: 'Try it: low perfusion pressure', d: 'Look at one real hour and decide which two things to correct.', h: 'lab.html#trauma/icp/cpp'}},
   {h: 'Opening the skull', v: {f: 'tb-decomp', cap: 'Real CT after decompressive craniectomy on the right: a large piece of bone is missing (left side of the picture).'}, p: `**Decompressive craniectomy** removes a large piece of bone, at least 12 by 15 cm, and leaves it out.

In the RESCUEicp trial (ICP that did not respond to treatment) 27% died after surgery and 49% with drugs alone. But more survivors were severely disabled. Tell the family honestly: it saves lives, but not always the life the person had.

Early craniectomy only for a raised number does not improve the outcome.

Later problems: brain [[bulging through the gap::fig:tb-herniation-out~T2 MRI six months later: brain and fluid bulge through the bone gap on the right.]], fluid collections, [[hydrocephalus::fig:tb-hydroceph~Day 5 after craniectomy: wide ventricles with blood in them.]]. The bone is put back later.`},
   {h: 'Bleeding, seizures and other drugs', v: {lab: 'trauma/ct/ct107', s: 8, cap: 'Several bleeds at once. With a scan like this, stopping the bleeding is as urgent as treating the pressure.'}, p: `**Tranexamic acid.** NICE: consider a 2 g bolus if GCS is 12 or less, within 2 hours, before the CT, when there is no active bleeding elsewhere. With suspected bleeding elsewhere, follow the major trauma protocol instead (usually 1 g, then 1 g over 8 hours, started within 3 hours). In the CRASH-3 trial the effect over all patients was small and not certain; it seemed to help in mild and moderate injury, not in severe.

**Reverse blood thinners** as soon as you see blood:

- warfarin: prothrombin complex concentrate and vitamin K
- apixaban, rivaroxaban: four-factor prothrombin complex concentrate (preferred to andexanet alfa in the 2026 guideline)
- dabigatran: its antidote, idarucizumab
- platelets for patients on aspirin after trauma: no clear advice

**Seizures.** Phenytoin lowers early seizures (first 7 days), not later epilepsy. Levetiracetam is widely used, with less evidence. Stop after a week if there was no seizure.

**Also:** start feeding within days, and prevent leg clots once the bleed is stable.`, q: {q: 'A woman on rivaroxaban has an acute subdural. Which drug fits the 2026 guideline best?', o: ['Prothrombin complex concentrate', 'Protamine sulfate', 'Platelet transfusion', 'Dexamethasone'], a: 'Prothrombin complex concentrate', w: 'It is the conditional first choice for factor Xa inhibitors. Protamine reverses heparin.'}}],
  k: ['A wide pupil and a falling GCS: treat first, then scan.', 'Head up, oxygen, blood pressure, hypertonic saline or mannitol, surgeon.', 'ICP 22 or less, CPP 60 to 70. Go up the tiers.', 'No steroids. Hyperventilation only as a short bridge.', 'Craniectomy saves lives, but more survivors are disabled.'],
  x: [{q: 'In the ward a patient with a contusion drops from GCS 14 to 8, and the right pupil is wide. What is the first drug step?', o: ['Hypertonic saline', 'Dexamethasone', 'Phenytoin', 'Morphine alone'], a: 'Hypertonic saline', w: 'It lowers ICP within minutes (mannitol is the other choice), while you secure the airway and call neurosurgery.'}, {q: 'ICP is 27 in spite of sedation, CSF drainage and hypertonic saline. The CT is two days old. Next?', o: ['Repeat the CT', 'Start methylprednisolone', 'PaCO2 of 25 for two days', 'Remove the sensor'], a: 'Repeat the CT', w: 'Between the tiers always look for a clot that can be removed.'}, {q: 'Clot on the left, wide left pupil, weak LEFT arm. How is that possible?', o: ['The midbrain is pressed against the opposite edge of the tentorium', 'The clot on the left has torn the right third nerve as well', 'The left side of the brain moves the left arm in most people', 'The left middle cerebral artery is closed by the clot'], a: 'The midbrain is pressed against the opposite edge of the tentorium', w: 'Kernohan notch: a false sign of side. The pupil shows the correct side, here the left.'}],
  r: [['Hawryluk et al. Treatment algorithm for raised ICP (SIBICC). Intensive Care Med 2019', 'https://doi.org/10.1007/s00134-019-05805-9'], ['Hutchinson et al. Decompressive craniectomy (RESCUEicp). N Engl J Med 2016', 'https://doi.org/10.1056/NEJMoa1605215'], ['CRASH-3. Tranexamic acid in traumatic brain injury. Lancet 2019', 'https://doi.org/10.1016/S0140-6736(19)32233-0'], ['Neurocritical Care Society. Antithrombotic-associated haemorrhage. Neurocrit Care 2026', 'https://doi.org/10.1007/s12028-026-02601-4']]},
 {t: 'Concussion, the time after, and brain death', m: 13, g: ['Diagnose concussion and guide the return to school and sport', 'Give safe discharge advice and know late problems', 'Explain how brain death is confirmed in Saudi Arabia'],
  s: [
   {h: 'Concussion', v: {f: 'tb-mild-swi', cap: 'A teenage goalkeeper. A: small bleed on CT. B: black dots on SWI six weeks later. With visible blood it is more than a concussion.'}, p: `A **concussion** is a mild brain injury with short loss of function: confusion, memory gap, headache, dizziness, slow thinking. Most people are **not** unconscious. The CT is normal. You do a CT only to exclude a bleed, not to prove a concussion.

**On the field:** if you suspect it, take the player out. No return on the same day. Send to hospital at once for: loss of consciousness, seizure, neck pain, weakness, repeated vomiting, or getting worse.

The **SCAT6** test helps in the first 72 hours. Later in the clinic use the SCOAT6.`, q: {q: 'A player is dazed for one minute after a knock and then says that she is fine. What now?', o: ['She leaves the game and is examined', 'She plays on if she knows the score', 'She plays on with a helmet', 'She rests for five minutes and returns'], a: 'She leaves the game and is examined', w: 'Suspicion is enough. A second hit before recovery is dangerous.'}},
   {h: 'Back to school and sport', v: {lab: 'trauma/ct/ct99', s: 12, cap: 'A normal CT. After a concussion the scan looks like this, and the patient can still feel unwell for weeks.'}, p: `Relative rest for up to **2 days**: light walking is allowed, less screen time. A dark room is outdated. School comes before sport.

Then one step at a time, each at least **24 hours**:

1. Normal daily activity
2. Light, then moderate aerobic exercise
3. Own sport, alone, without risk of a knock
4. Training without contact
5. Full contact, after a medical check
6. Match

Steps 4 to 6 only when all symptoms are gone, also during exercise. If symptoms clearly get worse, stop and try again the next day.

The whole way takes at least a week. Most return within a month. Symptoms for more than **4 weeks** need a specialist team: headache, neck, balance, sleep and mood can each be treated.`},
   {h: 'Going home safely', v: {f: 'tb-scalp-sdh', cap: 'A thin subdural on the day of injury. Seven days later the clot was larger and pushed the brain: some people talk first and get worse afterwards.'}, p: `Home is right when GCS is 15, there is no other reason to stay, and a **responsible adult** is there for the first 24 hours.

! Give it in words and in writing. **Come back at once** if: hard to wake, confused, worse headache, vomiting, seizure, weakness, clear fluid from nose or ear.

In hospital: check **every half hour** until GCS is 15. Then half-hourly for 2 hours, hourly for 4 hours, then every 2 hours. If the GCS falls, scan again.

Say also: no alcohol, no sport for now, ask before driving.`},
   {h: 'Weeks and years later', v: {f: 'tb-hydroceph', cap: 'CT on day 5 after a right craniectomy: large ventricles with blood in them. The CSF does not drain well.'}, p: `When recovery stops or goes backwards, look for something that you can treat:

- **Chronic subdural**, weeks later
- **Hydrocephalus**: slow, unsteady, incontinent
- **Post-traumatic epilepsy**: see [[the first seizure::course.html#epi/4]]
- **Pituitary failure**: tired, low sodium, low blood pressure, no periods. It can follow even a mild injury
- **Depression**, poor sleep, headache, loss of smell

**Chronic traumatic encephalopathy** follows many repeated knocks. It can be proved only [[after death::fig:tb-cte~Brain of a former street boxer. Brown tau protein lies deep in the sulci (stars) and round a vessel (V).]].

**Outlook.** Age, movement score, pupils, low blood pressure or low oxygen, and the CT all count. Do not promise and do not take away hope in the first days: some people improve over months.`},
   {h: 'Brain death', v: {f: 'tb-bd-cta', cap: 'CT angiogram of a patient with clinical brain death after a car crash: contrast stops below the skull, and the brain arteries stay empty.'}, p: `Brain death is the complete and **permanent** loss of all brain function, brainstem included. It is death. It is not a coma, and not a vegetative state.

**Before the test:** a known cause that explains it, imaging that fits, no sedative or relaxing drugs, no severe metabolic problem, temperature of at least 36 °C, normal blood pressure.

**The examination:** deep coma, no [[brainstem reflexes::anat.html#stem/5]] (pupils, cornea, eye movements, gag, cough), and **no breath** in the apnoea test, with PaCO2 of 60 mmHg or more and pH under 7.30. Reflexes of the spinal cord can remain. Explain this to the family.

**Saudi Arabia** (organ transplantation directory, 2025 file): two examinations by trained doctors who are not in the transplant team. Interval 6 hours in adults, 12 hours from 31 days to 18 years, 24 hours in newborns. The protocol also lists a confirmatory test: EEG or a [[blood flow test::fig:tb-bd-spect~Perfusion scan: no tracer in the brain, only in the tissue around it.]]. Follow the official form in your hospital. Possible donors are reported from GCS 5 or less.`, q: {q: 'A patient has no brainstem reflexes, but the temperature is 33 °C and midazolam is still running. Can you declare brain death?', o: ['No, correct both first', 'Yes, reflexes are absent', 'Yes, if the family agrees', 'Yes, after one more hour'], a: 'No, correct both first', w: 'Cold and sedatives can imitate brain death. These conditions must be excluded before the examination counts.'}}],
  k: ['Suspected concussion: out of the game, no return the same day.', 'Relative rest for up to 2 days, then steps of at least 24 hours.', 'Written advice and an adult for the first 24 hours.', 'If recovery goes backwards, look for subdural, hydrocephalus, seizures, pituitary failure.', 'Brain death: known cause, no confounders, coma, no reflexes, no breath.'],
  x: [{q: 'Five weeks after a concussion a student still has headaches and poor sleep. What is right?', o: ['Refer to a team that treats each symptom', 'Tell her to rest in a dark room', 'Say that nothing can be done', 'Repeat the CT every week'], a: 'Refer to a team that treats each symptom', w: 'More than four weeks means persisting symptoms. They can be treated.'}, {q: 'Four months after a severe injury a man walks worse, is slow and has become incontinent. First thought?', o: ['Hydrocephalus', 'Normal recovery', 'Laziness', 'Migraine'], a: 'Hydrocephalus', w: 'Getting worse after getting better needs a new scan.'}, {q: 'The leg of a patient with confirmed brain death moves when the foot is touched. This means', o: ['A spinal reflex: the diagnosis stands', 'The patient is awake', 'The test was wrong in every case', 'He feels pain'], a: 'A spinal reflex: the diagnosis stands', w: 'The spinal cord can still work. Explain it to the family before they see it.'}],
  r: [['Patricios et al. Consensus statement on concussion in sport, Amsterdam 2022. Br J Sports Med 2023', 'https://doi.org/10.1136/bjsports-2023-106898'], ['Greer et al. Determination of brain death (World Brain Death Project). JAMA 2020', 'https://doi.org/10.1001/jama.2020.11586'], ['Saudi Center for Organ Transplantation. Directory and procedures', 'https://www.scot.gov.sa/'], ['NICE. Head injury (NG232). 2023', 'https://www.nice.org.uk/guidance/ng232']]}]},
]};
