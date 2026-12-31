/* Course: dizziness and vertigo. Guidelines: GRACE-3 2023, Barany Society criteria 2015 to 2022, AAO-HNS BPPV 2017 and Meniere 2020. */
(window.COURSES = window.COURSES || {}).vertigo = {n: 'Dizziness and vertigo', short: 'Vertigo', lead: 'Five lectures: sort dizziness by timing and trigger, treat positional vertigo at the bedside, find the stroke among the ears, and help people who stay dizzy.',
note: 'Follows the GRACE-3 emergency guideline (2023), the Barany Society criteria and the American ENT guidelines on BPPV (2017) and Meniere disease (2020). Drug use differs by country, so check local guidance.',
units: [
{n: 'Understand', d: 'What the patient means, and how the balance system fails.', l: [
 {t: 'What dizzy means: timing and triggers', m: 11, g: ['Take a history that sorts dizziness into three groups', 'Say why a one-sided loss makes the eyes beat', 'Choose the right bedside test for each group'],
  s: [
   {h: 'Do not start with the word', v: {f: 'vt-labyrinth', cap: 'A human right inner ear rebuilt from a micro-CT scan. The three rings are the semicircular canals. Nerve tissue is yellow.'}, p: `Patients say "dizzy" for spinning, rocking, near-fainting and unsteady walking, and they often change the word when asked again. So the **type** of dizziness is a weak guide.

Ask instead about **timing** and **triggers**:

1. Is it there **now, all the time**, or does it come in attacks?
2. How **long** is one attack: seconds, minutes, hours, days?
3. What **brings it on**: rolling in bed, standing up, loud sound, nothing?
4. What comes **with** it: hearing loss, headache, double vision, weakness, neck pain?

A trigger is not the same as worsening. Almost everyone with vertigo feels **worse** on moving. A trigger **starts** an attack in a person who felt well before it.`, q: {q: 'A man has spun without a break since morning. Moving his head makes it worse. Head movement is here', o: ['A factor that makes it worse', 'The trigger of his attacks', 'Proof of positional vertigo', 'A sign of low blood pressure'], a: 'A factor that makes it worse', w: 'He is dizzy at rest too. This is continuous vertigo, not positional vertigo.'}},
   {h: 'Three patterns', v: {f: 'vt-time', cap: 'A typical short attack of BPPV: a pause, a quick rise, then it fades. On sitting up it turns the other way.'}, p: `| Pattern | Common causes | First test |
| **Continuous**, for a day or more | Vestibular neuritis, **stroke** | HINTS, hearing, gait |
| **Attacks with a trigger** | BPPV, low blood pressure on standing | [[Dix-Hallpike::lab.html#vertigo/eyes/dh]], blood pressure lying and standing |
| **Attacks without a trigger** | Vestibular migraine, Meniere disease, **TIA** | A careful history |

Doctors call the first pattern the **acute vestibular syndrome**. A patient seen after a few hours, still spinning, is handled in the same way.

A fourth group is dizzy on **most days for months**: see the last lecture.

! Before you think of the ear, check the heart and the blood: pulse, blood pressure, glucose, and an ECG if there was fainting, palpitations or chest pain.`, q: {q: 'Spinning for 20 seconds each time she lies down, well in between. Which test comes first?', o: ['Dix-Hallpike test', 'Head impulse test', 'CT of the head', 'Caloric test'], a: 'Dix-Hallpike test', w: 'Attacks with a trigger: provoke one and look at the eyes.'}},
   {h: 'Why the eyes beat', v: {lab: 'vertigo/eyes/nl', cap: 'Left vestibular neuritis. Slow drift to the patient\'s left, fast jump to the right. Yellow: horizontal eye position.'}, p: `At rest both inner ears send a steady signal. The brain compares them. If one ear falls silent, the brain reads this as turning towards the **healthy** side.

The [[reflex from ear to eye::fig:os-vor~The vestibulo-ocular reflex uses three neurons.]] then pushes the eyes slowly towards the **weak** ear. A fast jump brings them back. This is **nystagmus**, and it is named after the fast jump. So the eyes **beat away from the weak ear**, and the patient tends to fall **towards** it.

Three features of nystagmus from the ear:

- horizontal with a little turning
- the **same direction** wherever the patient looks, stronger when looking towards the fast jump
- held down by fixing on a target, so it [[grows behind Frenzel goggles::lab.html#vertigo/eyes/fre]]`, d: `The canals work in pairs. The superior division of the nerve serves the anterior and horizontal canals and the utricle, the inferior division the posterior canal and the saccule. Neuritis hits the [[superior division::fig:vt-divisions~Black marks the damage: B superior, C inferior, D both.]] or both far more often than the inferior alone.`, q: {q: 'The eyes beat to the left in every direction of gaze. If the ear is the cause, which ear is weak?', o: ['Right', 'Left', 'Both', 'Neither'], a: 'Right', w: 'The fast phase points away from the weak ear.'}, tool: {n: 'Try it: name the nystagmus', d: 'Real recordings of patients. Say the direction before you read the answer.', h: 'lab.html#vertigo/eyes'}},
   {h: 'Dizzy on standing', p: `Some people are dizzy only when they get **up**, not when they turn in bed. Measure blood pressure and pulse lying, then for **3 minutes** standing.

- **Orthostatic hypotension**: a lasting fall of 20 systolic or 10 diastolic. Look for new tablets, fluid loss, bleeding, diabetes, Parkinson disease.
- **Postural tachycardia**: the pulse rises by 30 or more within 10 minutes and the pressure does not fall. Mostly young adults.

BPPV can also come on getting up from bed. The key question is: **"Do you get it when you turn over while lying down?"** Blood pressure does not fall when you roll over.`, q: {q: 'A woman of 72 is dizzy on getting out of bed, and also on turning over in bed. The second fact points to', o: ['BPPV', 'Low blood pressure', 'Dehydration', 'Slow heart rhythm'], a: 'BPPV', w: 'Turning while lying does not lower blood pressure. She may have both, so test both.'}},
   {h: 'What must not be missed', v: {f: 'vt-pica-small', cap: 'Diffusion MRI: small infarcts in the left medial cerebellum (arrows) in a man of 63 first thought to have positional vertigo.'}, p: `Dizziness is usually harmless. Think of a dangerous cause when you find:

- double vision, slurred speech, trouble swallowing, numb face, weakness, or a clumsy limb
- **cannot sit or walk** without help
- new severe **headache or neck pain**: think of [[arterial dissection::fig:vt-vadcta~CT angiogram: a flap in the left vertebral artery near its origin (arrow). This woman had no pain.]]
- new **deafness** on one side
- fainting, chest pain or an irregular pulse

Isolated vertigo **can** be a stroke. A normal examination of the limbs does not exclude it, so look at the eyes and the gait every time.`}],
  k: ['Ask about timing and triggers, not only what "dizzy" feels like.', 'Continuous: HINTS. Triggered: Dix-Hallpike and standing blood pressure. Spontaneous attacks: history.', 'The eyes beat away from the weak ear.', 'Turning over in bed separates BPPV from low blood pressure.'],
  x: [{q: 'A man of 58 had two spells of spinning last week, each for ten minutes, while sitting at his desk. He is well now. Which approach fits?', o: ['History for TIA and migraine', 'HINTS examination now', 'Epley on both sides now', 'Reassure without questions'], a: 'History for TIA and migraine', w: 'Attacks without a trigger that have ended. HINTS needs vertigo that is present now.'},
     {q: 'A patient with neuritis has right-beating nystagmus. Which other finding fits?', o: ['He leans to the left', 'He leans to the right', 'He falls straight back', 'He has a dropped left foot'], a: 'He leans to the left', w: 'Right-beating means a weak left ear, and the body falls towards the weak side.'},
     {q: 'Which patient needs the fastest action?', o: ['Vertigo for 3 hours, cannot sit without support', 'Spinning for seconds on lying down, for 2 weeks', 'Rocking in shops for a year, normal examination', 'Dizzy on standing after a new prostate drug'], a: 'Vertigo for 3 hours, cannot sit without support', w: 'Severe truncal ataxia points to the cerebellum or brainstem: treat as a stroke.'}],
  r: [['Newman-Toker and Edlow. TiTrATE. Neurologic Clinics 2015', 'https://doi.org/10.1016/j.ncl.2015.04.011'], ['Edlow et al. GRACE-3: acute dizziness and vertigo. Academic Emergency Medicine 2023', 'https://doi.org/10.1111/acem.14728'], ['Kim et al. Hemodynamic orthostatic dizziness: criteria. Journal of Vestibular Research 2019', 'https://doi.org/10.3233/VES-190655']]}]},

{n: 'Diagnose', d: 'Seconds, days, and attacks that come alone.', l: [
 {t: 'Positional vertigo: find it and fix it', m: 12, g: ['Do a Dix-Hallpike test and read the eyes', 'Choose the right manoeuvre for the canal', 'Know when positional vertigo is not BPPV'],
  s: [
   {h: 'Loose crystals', v: {lab: 'vertigo/eyes/pcl', cap: 'Left Dix-Hallpike. The eyes beat up, and the white cross shows the turning. The top of the eye jumps to the lower, left ear.'}, p: `The utricle carries small calcium crystals, the **otoconia**. If some break off and fall into a [[semicircular canal::fig:vt-labyrinth~Right inner ear, micro-CT. The rings are the canals.]], they roll when the head moves. They drag the fluid, and the brain feels a turn that is not there. This is **benign paroxysmal positional vertigo (BPPV)**, the most common cause of vertigo.

- Attacks last **less than a minute**, on lying down, rolling over, looking up or bending
- Between attacks there may be mild unease
- Hearing does not change
- More common after 60 and in women; also after head injury or neuritis

The **posterior canal** hangs lowest and is affected in 85 to 95% of cases. The horizontal canal comes next.`, q: {q: 'Which story fits BPPV best?', o: ['Seconds of spinning on rolling in bed', 'Hours of spinning with a full ear', 'A day of spinning with vomiting', 'Rocking all day for six months'], a: 'Seconds of spinning on rolling in bed', w: 'Short attacks with a change of head position.'}},
   {h: 'The Dix-Hallpike test', v: {lab: 'vertigo/eyes/dh', cap: 'Dix-Hallpike to the right: head turned 45 degrees, then down with the right ear low. Faster than real.'}, p: `1. Ask about neck disease. Explain that it may bring on the vertigo for a short time.
2. Sit the patient so that the head will pass the end of the bed.
3. Turn the head **45 degrees** to one side.
4. Lie the patient back quickly, head hanging a little.
5. Keep the eyes open and **watch for up to 30 seconds**.
6. Sit up, look again, and test the **other side**.

**Positive for the posterior canal:** after a pause of some seconds, the eyes beat **up**, and the top of the eye turns towards the **lower** ear. It fades within a minute and reverses on sitting up. The [[other side is quiet::lab.html#vertigo/eyes/pco]].

With severe neck or back disease, do not hang the head. Use the side-lying version or refer.`, q: {q: 'In the left Dix-Hallpike the eyes beat up and turn to the left ear for 20 seconds. The right side is negative. You treat', o: ['The left posterior canal', 'The right posterior canal', 'Both posterior canals', 'The left horizontal canal'], a: 'The left posterior canal', w: 'The lower ear in the positive test is the affected one.'}, tool: {n: 'Try it: read the positional tests', d: 'Compare right, left, horizontal canal and a central cause.', h: 'lab.html#vertigo/eyes/pcr'}},
   {h: 'Epley: treat at once', v: {f: 'vt-epley', cap: 'The Epley manoeuvre drawn for a left ear. In the small canal drawings the black dot is the crystals.'}, p: `Do it in the same visit. No scan is needed when the picture is typical.

1. Head 45 degrees to the affected side, lie back, head hanging
2. Turn the head 90 degrees to the healthy side
3. Roll onto that side, nose to the floor
4. Sit up, chin down

Hold each step **at least 30 seconds**. [[Watch the film::lab.html#vertigo/eyes/ep]]. The odds of being free of symptoms are about five times higher than without treatment, and up to 80% are well after the first visit.

! Repeat the test. If it is still positive, do the manoeuvre again. Hold on to the patient on sitting up: some feel pulled backwards.

Afterwards the patient may move and sleep as usual. Drugs against vertigo do **not** treat BPPV.`, d: `The **Semont** manoeuvre is an alternative and can be done at home. A version with more head extension brought relief in a median of 1 day against 2 days when patients repeated it. In fewer than 5% the crystals fall into the horizontal canal during treatment: the nystagmus becomes horizontal, and the treatment changes.`},
   {h: 'The horizontal canal', v: {lab: 'vertigo/eyes/geo', cap: 'Roll test. Head left: left-beating. Head right: right-beating and much stronger. It beats to the ground: geotropic. Right canal.'}, p: `If the Dix-Hallpike shows **horizontal** nystagmus, or none in spite of a clear story, do the **supine roll test**: patient on the back, turn the head quickly 90 degrees to each side.

| The eyes beat | Name | Affected side |
| To the lower ear | Geotropic | The **stronger** side |
| To the upper ear | [[Apogeotropic::lab.html#vertigo/eyes/apo]] | The **weaker** side |

Treat the geotropic form with the [[barbecue roll::lab.html#vertigo/eyes/le]]: quarter turns away from the affected ear. The apogeotropic form is harder to treat and can also come from the cerebellum, so refer if it does not clear.`, q: {q: 'Roll test: horizontal beats to the lower ear on both sides, stronger with the left ear down. Best treatment?', o: ['Barbecue roll to the right', 'Epley for the left side', 'Epley for the right side', 'Barbecue roll to the left'], a: 'Barbecue roll to the right', w: 'Geotropic, left stronger: left horizontal canal. Roll away from the affected ear.'}},
   {h: 'When it is not BPPV', v: {lab: 'vertigo/eyes/cen', cap: 'Central positional nystagmus. With the head hanging the eyes beat straight down. The curve is vertical eye position.'}, p: `Think of the cerebellum when positional vertigo comes with any of these:

- **Straight downbeat** nystagmus, or nystagmus that lasts as long as the position is held
- A positive test on many days in spite of correct manoeuvres
- Headache, clumsy limbs, poor gait, double vision
- Nystagmus in the sitting position that changes with gaze

Small [[cerebellar infarcts::fig:vt-vadmri~FLAIR MRI: left cerebellar infarct in a woman in her thirties with short positional vertigo and no pain.]] have been taken for BPPV. In those reports the positional tests were negative or the examination showed **other signs**. A story that sounds right is not enough: you need the typical eyes.`, q: {q: 'A man of 66 has positional vertigo. Dix-Hallpike is negative on both sides, and he veers to the left when walking. Next?', o: ['MRI of the brain', 'Epley on both sides', 'Tablets for a month', 'Repeat test in a year'], a: 'MRI of the brain', w: 'No typical nystagmus and a gait problem: look for a central cause.'}}],
  k: ['BPPV: seconds, with head movement, hearing unchanged.', 'Test both sides. Up and turning to the lower ear means the posterior canal of that ear.', 'Epley at once, no scan, no tablets, no bed rest.', 'Horizontal beats: roll test and barbecue roll.', 'Straight downbeat or other signs: scan.'],
  x: [{q: 'After an Epley for the right side, the repeat test shows strong horizontal nystagmus. What has happened?', o: ['Crystals moved to the horizontal canal', 'The patient has had a small stroke', 'The posterior canal is now damaged', 'The left ear has become affected'], a: 'Crystals moved to the horizontal canal', w: 'This happens in fewer than 5%. Do the roll test and treat that canal.'},
     {q: 'A woman of 70 with typical right posterior BPPV asks for "the brain scan and the dizzy tablets". The best answer?', o: ['Neither; the manoeuvre treats the cause', 'Scan first, then treat if it is normal', 'Tablets now, manoeuvre if they fail', 'Both, because of her age and falls'], a: 'Neither; the manoeuvre treats the cause', w: 'Guidelines advise against both in typical BPPV. Sedating tablets add to her risk of falling.'},
     {q: 'Which finding fits BPPV least?', o: ['Nystagmus as long as the head hangs', 'A pause before the nystagmus begins', 'Reversal when the patient sits up', 'Vomiting after the first test'], a: 'Nystagmus as long as the head hangs', w: 'Typical BPPV fades within a minute. Lasting nystagmus is either crystals stuck to the cupula or a central cause.'}],
  r: [['Bhattacharyya et al. Clinical practice guideline: BPPV (update). Otolaryngology Head and Neck Surgery 2017', 'https://doi.org/10.1177/0194599816689667'], ['von Brevern et al. BPPV: diagnostic criteria. Journal of Vestibular Research 2015', 'https://doi.org/10.3233/VES-150553'], ['Edlow et al. GRACE-3. Academic Emergency Medicine 2023', 'https://doi.org/10.1111/acem.14728'], ['Strupp et al. SemontPLUS trial. Frontiers in Neurology 2021', 'https://doi.org/10.3389/fneur.2021.652573']]},

 {t: 'Vertigo that does not stop: neuritis or stroke', m: 14, g: ['Do and read the three parts of HINTS, plus hearing and gait', 'Know when HINTS does not apply', 'Act safely when the first scan is normal'],
  s: [
   {h: 'The question', v: {lab: 'vertigo/eyes/pica', cap: 'Right cerebellar infarct (arrow). The nystagmus beats in one direction only, as in neuritis. The eyes alone can mislead.'}, p: `A patient has been spinning for hours, vomits, cannot bear to move, and has nystagmus. Most have **vestibular neuritis**. Some have a **stroke** of the cerebellum or brainstem, often without weakness or speech trouble.

Two common mistakes:

- **"The CT is normal."** A plain CT finds blood but misses most early strokes at the back of the brain.
- **"No weakness, so it is the ear."** Look at the eyes, the ears and the gait.

The best early test is a trained examiner. In a review of 11 studies, HINTS found about **93%** of the brain causes and was right in about **91%** of the ear causes. Those examiners were trained. Practise before you rely on it.`},
   {h: 'Head impulse', v: {lab: 'vertigo/eyes/hitr', cap: 'Right neuritis. After a quick turn of the head to his right the eyes jump back to the target.'}, p: `Ask the patient to look at your nose. Hold the head and turn it **quickly by about 10 to 20 degrees**, without warning, to each side.

- **Catch-up jump** on one side: that ear or nerve is weak. This is the **safe** result.
- [[No jump::lab.html#vertigo/eyes/hitn]]: the reflex works. In a patient with continuous vertigo and nystagmus this is the **worrying** result.

It feels upside down, so say it aloud: **"In constant vertigo, normal is bad."**

A camera in goggles can measure it. Below about 0.8 the [[gain::fig:vt-vhit-ab~A: normal. B: the eye is too slow, then catch-up jumps follow.]] is low for a horizontal canal in most systems. The criteria for neuritis suggest below 0.7 on the weak side.`, q: {q: 'Continuous vertigo with left-beating nystagmus. For neuritis, on which side do you expect the catch-up jump?', o: ['Right', 'Left', 'Both', 'Neither'], a: 'Right', w: 'The eyes beat away from the weak right ear, and the jump appears when the head turns to the weak side.'}},
   {h: 'Nystagmus and skew', v: {lab: 'vertigo/eyes/skew', cap: 'Right lateral medullary infarct. As the cover moves across, each eye makes a small vertical correction. The right eye is lower.'}, p: `**Nystagmus.** Look straight ahead, then about 30 degrees to each side.

- One direction, horizontal with a little turning: may be the ear
- [[Right on right gaze, left on left gaze::lab.html#vertigo/eyes/gaze]]: brain
- Straight up, straight down, or only turning: brain

**Test of skew.** The patient looks at your nose. Cover one eye, then move the cover quickly to the other. Watch the eye that you uncover. A **vertical** correction is a skew: brain.

| Part | Ear | Brain |
| Head impulse | Catch-up jump, one side | **Normal** |
| Nystagmus | One direction | Changes, or vertical |
| Skew | None | Present |

**One brain sign is enough.** The ear needs all three to be safe.`, q: {q: 'Continuous vertigo. Catch-up jump to the right, left-beating nystagmus on left gaze and right-beating on right gaze, no skew. This is', o: ['Central', 'Peripheral', 'Positional', 'Normal'], a: 'Central', w: 'Nystagmus that changes direction with gaze is a brain sign. One is enough.'}, tool: {n: 'Try it: the HINTS check', d: 'Tick what you find and see what to do next, and when HINTS does not apply.', h: 'lab.html#vertigo/hints'}},
   {h: 'Two things to add: hearing and gait', v: {f: 'vt-mcp', cap: 'Infarcts of both middle cerebellar peduncles (red arrows, D and E). F: poor flow in the vertebral and basilar arteries. He had vertigo and a deaf left ear.'}, p: `**Hearing.** Rub your fingers beside each ear. The [[AICA::lab.html#vertigo/eyes/aica]] feeds the inner ear and part of the cerebellum, so an AICA stroke can give an **abnormal** head impulse and look like neuritis. New deafness on one side is the clue. HINTS alone found about 73% of AICA strokes, and with hearing about 91%.

Also look **into** the ear: [[vesicles::fig:vt-ramsay~Healing zoster of the right ear.]] suggest zoster.

**Gait.** Sit the patient up without support, then try to walk. A person with neuritis leans to one side but can usually walk. [[Unable to sit up alone::lab.html#vertigo/eyes/trunk]] means stroke until shown otherwise.

! HINTS does **not** apply if the vertigo has stopped, comes in short attacks, or there is **no nystagmus**. In one study, 44 of 101 strokes at the back of the brain had none. Then gait and the neurological examination decide.`},
   {h: 'If it may be a stroke', v: {f: 'vt-cbl-swell', cap: 'Woman of 30, vertebral artery dissection. The cerebellum is bright and swollen, and the fourth ventricle is pressed.'}, p: `1. Call the stroke team. Note when the patient was last well. Check glucose.
2. Nothing by mouth until swallowing is tested.
3. CT to exclude blood, with **CTA or MRA** of head and neck.
4. **MRI with diffusion.** In the first 48 hours it misses 10 to 20% of these strokes, in some studies more. **A normal early MRI does not exclude a stroke**: keep the patient, repeat the scan.

Treatment of the clot follows the [[stroke pathway::course.html#stroke/7]]. A typical small one is the [[lateral medullary infarct::stroke.html#syndromes/latmed]].

**Watch large cerebellar infarcts for some days.** Swelling can block the fluid and press on the brainstem. New headache, vomiting or **sleepiness** means a scan at once and a call to the neurosurgeon. [[Hydrocephalus::fig:vt-cbl-hydro~The same woman: wide ventricles.]] may need a drain, and a swollen infarct with falling consciousness needs surgical decompression.`, q: {q: 'Central HINTS after 10 hours. The MRI is normal. What next?', o: ['Keep her, treat as possible stroke, repeat MRI', 'Send her home, as the MRI excludes a stroke', 'Change the diagnosis to vestibular neuritis', 'Order a caloric test before anything else'], a: 'Keep her, treat as possible stroke, repeat MRI', w: 'The signs are more sensitive than an early MRI at the back of the brain.'}},
   {h: 'If it is neuritis', v: {f: 'vt-vhit-uni', cap: 'Woman of 64 with acute loss on the left. Left panel: gain 0.36 with red catch-up jumps. Right panel: gain 0.79, no jumps.'}, p: `**Vestibular neuritis** is a sudden loss of one vestibular nerve, probably viral. Hearing is normal. With new deafness the name labyrinthitis is used, but look for a stroke first.

- **Antiemetic and vestibular suppressant** for a few days only. Longer use slows recovery.
- **Move early.** Balance exercises speed up recovery.
- **Steroids**: may be discussed within 3 days of onset. The balance test recovers more often, but a benefit for how the patient feels is not proven.
- **Return at once** for double vision, slurred speech, trouble swallowing, weakness, severe headache or deafness.

The worst is over in days; unsteadiness can last weeks. Later, short positional attacks usually mean [[BPPV after neuritis::lab.html#vertigo/eyes/pcl]]: treat them. Neuritis comes back in about 2 to 11%. Repeated attacks need another diagnosis.`}],
  k: ['HINTS is for vertigo that is continuous, with nystagmus, now.', 'One brain sign is enough: normal impulse, changing or vertical nystagmus, skew.', 'Add hearing and gait. New deafness or being unable to sit means stroke until shown otherwise.', 'A normal CT or an early normal MRI does not exclude a stroke.', 'Neuritis: a few days of tablets, then move.'],
  x: [{q: 'A man of 50 has continuous vertigo and vomiting but no nystagmus, also without fixation. His head impulse is normal. He cannot walk without two helpers. What does the normal impulse tell you?', o: ['Nothing; his gait is the warning', 'It proves a cerebellar stroke', 'It proves the ears are healthy', 'He can go home with tablets'], a: 'Nothing; his gait is the warning', w: 'Without nystagmus HINTS does not apply. Severe gait trouble needs the stroke pathway.'},
     {q: 'Left-beating nystagmus in all gaze directions, catch-up jump to the right, no skew, new deafness in the right ear, atrial fibrillation. Best plan?', o: ['Stroke team and vessel imaging', 'Steroids and review next week', 'Epley manoeuvre to the right', 'Hearing test in one month'], a: 'Stroke team and vessel imaging', w: 'The three signs look peripheral, but new hearing loss and atrial fibrillation suggest an AICA stroke.'},
     {q: 'On day 2 of a large cerebellar infarct the nurse finds the patient hard to wake. The first step after airway and breathing is', o: ['CT now and call neurosurgery', 'Reduce the sedating tablets', 'Repeat the HINTS examination', 'MRI on the next free day'], a: 'CT now and call neurosurgery', w: 'Swelling with hydrocephalus or pressure on the brainstem is likely, and it can be treated.'}],
  r: [['Edlow et al. GRACE-3. Academic Emergency Medicine 2023', 'https://doi.org/10.1111/acem.14728'], ['Kim et al. Vascular vertigo and dizziness: criteria. Journal of Vestibular Research 2022', 'https://doi.org/10.3233/VES-210169'], ['Strupp et al. Acute unilateral vestibulopathy: criteria. Journal of Vestibular Research 2022', 'https://doi.org/10.3233/VES-220201'], ['Anburajan et al. HINTS+ to diagnose AICA stroke. Journal of Neurology 2026', 'https://doi.org/10.1007/s00415-026-13641-3']]},

 {t: 'Attacks that come alone: Meniere, migraine, TIA', m: 12, g: ['Use length, hearing and migraine signs to separate the attacks', 'Know when an attack may be a TIA', 'Plan treatment for Meniere disease and vestibular migraine'],
  s: [
   {h: 'The patient is well when you see them', v: {lab: 'vertigo/eyes/me', cap: 'An attack of right Meniere disease, filmed from a screen: left-beating. One hour later it beat to the right.'}, p: `Between attacks the examination is often normal, so the history is the test.

| | Length | Clue |
| **Vestibular migraine** | 5 minutes to 72 hours | Light and noise hurt, migraine history |
| **Meniere disease** | 20 minutes to 12 hours | Hearing falls, fullness, roaring in **one** ear |
| **TIA** | Usually minutes | New, vascular risk, other brainstem signs |
| **Paroxysmia** | Under 1 minute | Many identical attacks, also at rest |

! Ask the patient or the family to **film the eyes** during the next attack with a phone. In one study this worked well. The direction does [[not show the side::lab.html#vertigo/eyes/ml]], but it shows that the eyes really move during the attack.`},
   {h: 'Meniere disease', v: {f: 'vt-audio-low', cap: 'Hearing test. Red: right ear, with loss mainly for low tones, on the left of the chart. Blue: the normal left ear.'}, p: `The inner tube of the inner ear swells with fluid: **endolymphatic hydrops**. For a **definite** diagnosis you need:

- two or more attacks of vertigo, 20 minutes to 12 hours each
- **low to middle tone** hearing loss of the inner ear type, shown on an [[audiogram::lab.html#vertigo/pics/aul]]
- hearing, tinnitus or fullness that goes up and down in that ear

Test hearing early, because it may recover between attacks. A special MRI can show the [[swollen duct::fig:vt-hydrops~Vertical arrow: a swollen cochlear duct on the right, four hours after contrast.]], but the criteria do not need it.

Consider MRI of the inner ear canals when hearing is worse on **one** side: a [[small schwannoma::fig:vt-iacvs~T2 MRI: dark tissue fills the right inner ear canal, left of the picture.]] can look the same.`, q: {q: 'Which test does the diagnosis of Meniere disease depend on most?', o: ['Audiogram', 'CT of the ear', 'Caloric test', 'EEG'], a: 'Audiogram', w: 'Low to middle tone loss on an audiogram is part of the definite criteria.'}},
   {h: 'Treating Meniere disease', v: {f: 'vt-vng', cap: 'Eye trace after gentamicin was given into the right ear: strong left-beating nystagmus. The treatment works by weakening the ear.'}, p: `**In an attack:** rest, an antiemetic and a vestibular suppressant for a short time. Not every day.

**To prevent attacks**, step by step:

1. Explain the disease. Less salt and regular habits are often advised.
2. **Betahistine** or a **diuretic** may be tried. The evidence is weak: in a placebo-controlled trial betahistine was no better than placebo.
3. **Steroid** injected through the eardrum.
4. **Gentamicin** through the eardrum if attacks go on. It destroys balance function on that side and can harm hearing.
5. Surgery for a few.

Hearing aids and balance exercises help between attacks. Sudden falls without warning, called **drop attacks**, need quick referral.`, q: {q: 'Why is gentamicin through the eardrum kept for a later step?', o: ['It destroys balance function in that ear', 'It has no effect on vertigo attacks', 'It must be repeated every day for life', 'It causes migraine in most patients'], a: 'It destroys balance function in that ear', w: 'It stops attacks because the ear no longer responds. Hearing can also suffer.'}},
   {h: 'Vestibular migraine', v: {f: 'ha-draw-dark', cap: 'A girl of 14 drew her migraine: light off, door closed, television down. Ask about light and noise in every attack of vertigo.'}, p: `It is a common cause of repeated vertigo, and the headache may be missing. The criteria:

- **5 or more** attacks, moderate or severe, of **5 minutes to 72 hours**
- migraine now or in the past
- in **half or more** of the attacks: migraine headache, **light and noise** sensitivity, or a visual aura
- no better explanation

There is no test that proves it. Ears may buzz on both sides, but hearing does not go down step by step. If one-sided loss is on the audiogram and the criteria fit, call it Meniere disease.

**Treatment** follows [[migraine treatment::course.html#headache/3]]: sleep, meals, triggers, then a preventive such as propranolol, flunarizine, venlafaxine or topiramate. The trials in vestibular migraine are small. Avoid **valproate and topiramate** if pregnancy is possible.`, q: {q: 'Seven attacks of vertigo, one to six hours each. Light and noise hurt in five of them, headache in two. She had migraine at school. Audiogram normal.', o: ['Vestibular migraine', 'Meniere disease', 'Repeated neuritis', 'Vestibular paroxysmia'], a: 'Vestibular migraine', w: 'Light and noise sensitivity counts as a migraine feature, and it was there in more than half of the attacks.'}},
   {h: 'Could it be a TIA?', v: {f: 'vt-vadcta', cap: 'CT angiogram, side view. A flap in the left vertebral artery (arrow) in a woman in her thirties.'}, p: `Vertigo **alone** can be a TIA of the back of the brain. Suspect it when:

- it is **new**, sudden, and lasts minutes
- there was double vision, slurred speech, numb face, a clumsy limb or severe imbalance
- there is new **head or neck pain**
- risk is high: age, high blood pressure, diabetes, atrial fibrillation, known narrow arteries

Then use the **TIA pathway the same day**: ECG, and **CTA or MRA** of the head and neck. A plain CT is not enough. Start [[prevention::course.html#stroke/9]] with the stroke team.

A first attack never meets the criteria for migraine or Meniere disease, which need repeated attacks. In an older person with a first attack, think of the vessels.`, q: {q: 'A man of 69 with diabetes had 15 minutes of vertigo and double vision this morning. He is well now. Best plan?', o: ['Same-day TIA assessment with vessel imaging', 'Start betahistine and review him in a month', 'HINTS now and send him home if peripheral', 'Dix-Hallpike and then an Epley manoeuvre'], a: 'Same-day TIA assessment with vessel imaging', w: 'Vertigo with double vision is a brainstem event. HINTS does not apply after it has gone.'}},
   {h: 'Two rare ones worth knowing', v: {f: 'vt-scd', cap: 'CT in the plane of the canal. The bone over the right superior canal is missing at the arrow.'}, p: `**Superior canal dehiscence.** A small hole in the bone over the canal. Loud sound, coughing or straining moves the eyes and brings on vertigo. The patient may hear their own voice, steps or even eye movements too loudly. You need symptoms, a test **and** the CT: a hole alone is found in healthy people. Surgery is possible.

**Vestibular paroxysmia.** Ten or more identical attacks of **under a minute**, without a trigger, perhaps many a day. A [[vessel touches the nerve::fig:vt-loop~A loop of the AICA in the left inner ear canal (dotted arrow).]]. Carbamazepine or oxcarbazepine helps, and the response is part of the diagnosis. Vessel loops are common in healthy people, so do not diagnose it from the scan.`}],
  k: ['Length first: seconds, minutes, hours, days.', 'Meniere: 20 minutes to 12 hours, with low-tone loss in one ear on an audiogram.', 'Vestibular migraine: ask about light and noise. The headache may be missing.', 'A first new attack in a person at vascular risk is a TIA until you have looked.'],
  x: [{q: 'Three attacks of three hours with fullness in the right ear. The audiogram between attacks is normal. What is the best next step?', o: ['Repeat the audiogram soon after an attack', 'Exclude Meniere disease for good', 'Inject gentamicin through the eardrum', 'Treat with an Epley to the right'], a: 'Repeat the audiogram soon after an attack', w: 'The loss can come and go early in the disease. Try to catch it.'},
     {q: 'A woman of 38 has 20 identical spins a day, each of 10 seconds, also while sitting still. Dix-Hallpike is negative and hearing is normal. Which drug may help and support the diagnosis?', o: ['Carbamazepine', 'Betahistine', 'Prednisolone', 'Meclizine'], a: 'Carbamazepine', w: 'Short, frequent, identical attacks without a trigger suggest vestibular paroxysmia.'},
     {q: 'Which patient should NOT be labelled vestibular migraine yet?', o: ['A man of 70 with one 10-minute attack', 'A woman of 30 with nine attacks and aura', 'A man of 41 with six attacks and phonophobia', 'A girl of 19 with ten attacks and headache'], a: 'A man of 70 with one 10-minute attack', w: 'One attack does not meet the criteria, and at his age a TIA must be looked for first.'}],
  r: [['Lopez-Escamez et al. Diagnostic criteria for Meniere disease. Journal of Vestibular Research 2015', 'https://doi.org/10.3233/VES-150549'], ['Basura et al. Clinical practice guideline: Meniere disease. Otolaryngology Head and Neck Surgery 2020', 'https://doi.org/10.1177/0194599820909438'], ['Lempert et al. Vestibular migraine: criteria, update. Journal of Vestibular Research 2022', 'https://doi.org/10.3233/VES-201644'], ['Strupp et al. Vestibular paroxysmia: criteria. Journal of Vestibular Research 2016', 'https://doi.org/10.3233/VES-160589']]}]},

{n: 'Manage', d: 'Long-term dizziness, falls, and one plan for every dizzy patient.', l: [
 {t: 'Dizzy for months: chronic dizziness and falls', m: 12, g: ['Recognise bilateral vestibular loss and PPPD', 'Prevent falls and stop harmful tablets', 'Bring the whole course into one plan'],
  s: [
   {h: 'Sort it again', v: {f: 'vt-sider', cap: 'MRI sensitive to blood. A black rim on the brainstem and cerebellum: superficial siderosis, a rare cause of slow deafness and ataxia.'}, p: `Dizziness on most days for **three months or more** has a few common causes, and many people have more than one:

| Clue | Think of |
| Worse in the dark, vision jumps when walking | Loss of **both** balance organs |
| Worse in shops, queues, on scrolling | **PPPD** |
| On standing up | Low blood pressure, tablets |
| Numb feet, worse in the dark | [[Neuropathy::course.html#neurop/1]] or cord disease |
| Clumsy hands, slurred speech, nystagmus | Cerebellum |
| Seconds, on rolling over | BPPV that was missed |

Do the **Dix-Hallpike test in everyone** with long-term dizziness, above all in older people. It takes two minutes, and it is the easiest cause to cure.`, q: {q: 'A woman of 74 has had vague unsteadiness for five months. Which quick test may show a cause you can cure today?', o: ['Dix-Hallpike test', 'Caloric test', 'MRI of the brain', 'Hearing test'], a: 'Dix-Hallpike test', w: 'BPPV in older people is often vague and is treated on the spot.'}},
   {h: 'Loss of both balance organs', v: {lab: 'vertigo/eyes/hitb', cap: 'Head impulse in a woman of 56 with an inherited ataxia. The eyes slip and jump back on both sides.'}, p: `If both ears are lost there is **no spinning**, because the sides are equal. The patient reports:

- unsteady walking, much worse **in the dark** or on soft ground
- **oscillopsia**: signs and faces jump while walking
- **nothing** when sitting or lying still

**Examine:** catch-up jump on both sides, falls on foam with the eyes closed, reading a chart gets worse when you shake the head. The video test shows a [[low gain on both sides::fig:vt-vhit-bi~Man of 40: gain 0.34 left, 0.38 right.]], below 0.6.

**Causes:** often none is found. Known ones are **aminoglycosides**, above all gentamicin, then Meniere disease in both ears, meningitis, and inherited ataxias such as CANVAS.

! On any aminoglycoside, ask every few days about unsteadiness and jumping vision, and do a head impulse. Kidney disease raises the risk. Hearing may stay normal.`, q: {q: 'Two weeks into gentamicin a man says the ward "bounces" when he walks. Lying down he is well. What do you do?', o: ['Head impulse, and review the drug today', 'Epley manoeuvre on both sides today', 'Meclizine and wait until the course ends', 'Reassure him, since his hearing is normal'], a: 'Head impulse, and review the drug today', w: 'Oscillopsia suggests damage to both balance organs. The loss is often permanent, so act early.'}},
   {h: 'PPPD: the alarm that stays on', v: {f: 'vt-vhit-ab', cap: 'Video head impulse. A: normal. B: abnormal. In PPPD the balance tests are often normal, because the problem is how the brain uses the signals.'}, p: `**Persistent postural-perceptual dizziness** often begins after neuritis, BPPV, migraine or a panic attack. The first illness settles, but the brain stays on guard. Diagnose it by its own features:

- rocking or unsteadiness on **most days for 3 months** or more
- worse **standing or walking**, with **movement**, and with **busy scenes**: shelves, crowds, screens
- distress or trouble with daily life
- not better explained by something else

It is **real** and common. It is not "nothing". Say so, and give it its name.

**Treatment:**

1. A clear explanation
2. **Vestibular exercises** that start gently and grow
3. An **SSRI or SNRI** if needed: judge after 8 to 12 weeks, and continue for about a year if it works. The evidence comes mostly from studies without a control group.
4. Psychological treatment for fear and avoidance`, q: {q: 'Which sentence is best for a patient with PPPD?', o: ['Your balance system works but is stuck on high alert', 'Your tests are normal, so there is nothing wrong', 'You have a weak nerve, so avoid all movement', 'It is stress, so you need no more treatment'], a: 'Your balance system works but is stuck on high alert', w: 'It is true, it explains the symptoms and it opens the way to exercises.'}, d: `PPPD can sit beside another disease, for example bilateral loss or migraine. Treat both. Older people with a **mild** loss on both sides (gain 0.6 to 0.8, age 60 or more) are said to have **presbyvestibulopathy**; they need balance training.`},
   {h: 'Older people: stop the falls', v: {lab: 'vertigo/eyes/ep', cap: 'The Epley manoeuvre on the right side. In an older person, treating BPPV may also lower the risk of falls.'}, p: `Dizziness in an older person often has **three or four small causes**. Each one you remove helps.

- **BPPV**: test and treat
- **Blood pressure** lying and standing
- **Tablets**: sedatives, sleeping tablets, antihistamines for dizziness, blood pressure drugs, alpha blockers for the prostate
- **Eyes, feet, shoes, light at night**, loose carpets, a rail in the bathroom
- **Balance training** with a physiotherapist
- Bone health, because the next fall may break a hip

Ask about **prayer and washing**: bending and standing up on a wet floor is a common moment to fall. A chair is a good solution until it is treated.

! Vestibular suppressants such as meclizine are for **days, not months**. They slow recovery, sedate and cause falls. Stopping one is often the best treatment you give.`, q: {q: 'A man of 80 has fallen twice. He takes meclizine daily, a sleeping tablet and tamsulosin. Which is the best first step?', o: ['Review the tablets and test for BPPV', 'Add betahistine and book an MRI', 'Tell him to stay in bed for a week', 'Double the meclizine at bedtime'], a: 'Review the tablets and test for BPPV', w: 'All three drugs can cause falls, and BPPV is common and curable at his age.'}},
   {h: 'One plan for every dizzy patient', v: {f: 'vt-cbl-dwi', cap: 'A right cerebellar infarct (arrows) in a woman of 30. Vertigo began with sudden pain at the back of the head.'}, p: `1. **Vital signs, glucose, ECG if needed.** Any focal sign, or cannot sit: stroke pathway.
2. **Timing and trigger.**
3. **Continuous with nystagmus:** HINTS, hearing, gait. All safe: neuritis. Anything else: vessel imaging and MRI.
4. **Seconds with movement:** Dix-Hallpike, roll test, manoeuvre now.
5. **Attacks without a trigger:** migraine signs, hearing test, TIA risk.
6. **Months:** head impulse, foam, feet, blood pressure, tablets, busy scenes.

| Problem | Main treatment | Avoid |
| BPPV | Manoeuvre | Tablets, routine scans |
| Neuritis | Early movement | Suppressants for weeks |
| Meniere | Stepwise, ENT | Daily suppressants |
| Vestibular migraine | Migraine plan | Repeated scans |
| Bilateral loss | Balance training, light | More ototoxic drugs |
| PPPD | Explain, exercises, SSRI | "Nothing is wrong" |

**Safety advice for all:** no ladders, swimming alone or driving while attacks come without warning. Rules on driving differ by country. Tell every patient which signs mean "come back now".`, tool: {n: 'Try it: eight dizzy patients', d: 'Ask, examine, and decide who can go home.', h: 'lab.html#vertigo/cases'}}],
  k: ['Do a Dix-Hallpike in every person with long-term dizziness.', 'Worse in the dark with jumping vision: loss of both sides. Think of gentamicin.', 'PPPD is a real, positive diagnosis. Explain, exercise, then an SSRI.', 'Suppressants are for days, not months.'],
  x: [{q: 'After neuritis a year ago, a teacher feels she is swaying every day, worst in corridors full of students. Impulse test, gait and Dix-Hallpike are normal. She takes a suppressant daily. Best plan?', o: ['Stop it, explain PPPD, start exercises', 'Repeat steroids for the old neuritis', 'Order a new MRI every three months', 'Advise her to avoid busy corridors'], a: 'Stop it, explain PPPD, start exercises', w: 'Avoidance and suppressants keep PPPD going.'},
     {q: 'Which pair of findings separates bilateral vestibular loss from sensory neuropathy?', o: ['Catch-up jumps both sides, normal feeling in the feet', 'Falls with eyes closed, normal feeling in the feet', 'Falls with eyes closed, worse in the dark at night', 'Worse on soft ground, worse in the dark at night'], a: 'Catch-up jumps both sides, normal feeling in the feet', w: 'Both conditions are worse in the dark and with the eyes closed. The head impulse and the feet tell them apart.'},
     {q: 'A man of 77 feels unsteady for six months. Blood pressure 146/82 lying, 118/70 after two minutes standing. He began a new prostate drug in the summer. The main cause is probably', o: ['Orthostatic hypotension from the drug', 'Loss of both inner ear balance organs', 'Persistent postural-perceptual dizziness', 'A slowly growing vestibular schwannoma'], a: 'Orthostatic hypotension from the drug', w: 'The systolic pressure falls by 28 within three minutes. Alpha blockers for the prostate are a common reason.'}],
  r: [['Strupp et al. Bilateral vestibulopathy: criteria. Journal of Vestibular Research 2017', 'https://doi.org/10.3233/VES-170619'], ['Staab et al. PPPD: criteria. Journal of Vestibular Research 2017', 'https://doi.org/10.3233/VES-170622'], ['Popkirov et al. PPPD: a common, characteristic and treatable cause. Practical Neurology 2018', 'https://doi.org/10.1136/practneurol-2017-001809'], ['Agrawal et al. Presbyvestibulopathy: criteria. Journal of Vestibular Research 2019', 'https://doi.org/10.3233/VES-190672']]}]}
]};
