/* Course: spinal cord emergencies. NICE NG234 (2023) and NG41, GIRFT cauda equina pathway (2023), AO Spine and Praxis (2017, 2024), NMOSD 2015 and MOGAD 2023 criteria, PVA autonomic dysreflexia guideline (2020). */
(window.COURSES = window.COURSES || {}).cordem = {n: 'Spinal cord emergencies', short: 'Cord emergencies', lead: 'Five lectures: how to know that it is the cord, what presses on it, what harms it from inside, and what to do in the first hours and later.',
note: 'Rules follow NICE NG234 (2023) and NG41, the English cauda equina pathway (GIRFT 2023) and the AO Spine guidelines (2017, 2024). We found no national Saudi rule for these emergencies. Doses and timing differ between hospitals, so check your local guidance before you act.',
units: [
{n: 'Understand', d: 'Is it the cord, and at which level?', l: [
 {t: 'Is it the cord? Level, pattern, spinal shock, bladder', m: 12, g: ['Recognise a cord problem at the bedside', 'Find the level and the side from the signs', 'Explain why a fresh cord lesion can look floppy'],
  s: [
   {h: 'Three signs that say cord', v: {lab: 'cordem/spine/normal', s: 7, cap: 'Real lumbar MRI, close to normal. The grey band in the upper canal is the end of the cord. Below it only thin roots lie in the bright fluid. Scroll through it.'}, p: `Suspect the cord when you find:

- **Both legs** (or all four limbs) weak, and the face spared
- A **sensory level**: normal above a line on the trunk, less below it
- **Bladder or bowel** trouble, new

Add stiff legs, brisk reflexes and upgoing plantars, and it is almost certain. But these can be missing in the first days.

The cord ends at [[L1 to L2::lab.html#cordem/spine/normal]]. So stiff legs never come from the lower lumbar spine. The anatomy is in [[The spinal cord::course.html#anat/15]].

! In every patient with weak legs: draw a pin up the trunk, front and back, and look for a level. Then ask about urine.`, q: {q: 'Both legs are stiff, both plantars go up, the arms are normal. An MRI of the lumbar spine is normal. What next?', o: ['MRI of the thoracic and cervical spine', 'Nerve conduction studies of both legs', 'Reassure, the scan was normal', 'Lumbar puncture first'], a: 'MRI of the thoracic and cervical spine', w: 'The lumbar scan shows mostly roots. Upper motor neuron signs mean that the lesion is higher.'}},
   {h: 'Find the level', v: {cd: ['C5', ['lcs', 'gr', 'cu', 'st']]}, p: `Use three clues. The best one is the lost reflex.

| Clue | What it tells you |
| Lower motor neuron signs: thin muscle, lost reflex | The level itself |
| Upper motor neuron signs: stiff, brisk | The lesion is above |
| Sensory level | The lowest place it can be |

A lost biceps jerk with a brisk triceps jerk means C5 to C6.

The lesion can lie **higher** than the sensory level, so image more than the part you suspect. Also remember that cord segments lie above the vertebra with the same number: the T4 vertebra covers segment T6.`, tool: {n: 'Try it: find the level', d: 'Six short puzzles. Say level and side before you look.', h: 'lab.html#cordem/level'}},
   {h: 'Read the pattern', v: {f: 'sc-hemicord', cap: 'Real T2 scan after a stab wound at T8 (photo of the screen). Arrow: changed signal in the right half of the cord.'}, p: `| Pattern | Lost | Think of |
| Whole cord | Everything below | Injury, myelitis, compression |
| [[One half::anat.html#cord/T8]] | Same side: power, position. Other side: pain | [[Knife::fig:sc-stab-ct~CT of the same patient: a blade from behind crosses the canal and ends in the T8 vertebra.]], [[disc::fig:sc-disc-c56~A disc at C5/6 presses on the right front of the cord. This patient had an incomplete Brown-Séquard syndrome.]], tumour, MS |
| Centre | Pain in a cape, weak hands | [[Syrinx::fig:sc-syrinx-sag~A long cavity in the cord from C2 to T2. The dotted line: the cerebellar tonsils hang 6 mm too low.]], neck injury |
| Front | Power and pain; vibration stays | Infarct |
| Back | Position and vibration | B12, copper, nitrous oxide |

Most real patients have a mixture. Name the nearest pattern and move on to the scan.`, q: {q: 'Vibration is normal in both feet, but pinprick and power were lost in both legs within an hour. Which artery?', o: ['Anterior spinal artery', 'Posterior spinal arteries', 'Middle cerebral artery', 'Basilar artery'], a: 'Anterior spinal artery', w: 'It feeds the front two thirds of the cord. The dorsal columns have their own supply.'}},
   {h: 'Two kinds of shock', v: {f: 'sc-dislocation', cap: 'Real CT: a step between C5 and C6. An injury this high can cause both kinds of shock.'}, p: `**Spinal shock** is about reflexes. After a sudden severe lesion everything below is floppy, without reflexes and without feeling. It often lasts 4 to 6 weeks. The **bulbocavernosus reflex** (pull gently on the catheter, feel the anus tighten) is one of the first to return, sometimes within days, and is taken as the sign that spinal shock is ending. Tendon reflexes and tone rise later, over weeks.

**Neurogenic shock** is about blood pressure. A lesion at or above **T6** cuts the sympathetic supply. The vessels open and the heart slows down: **low pressure, slow pulse, warm skin**.

| | Blood loss | Neurogenic shock |
| Pulse | Fast | Slow |
| Skin | Cold, wet | Warm, dry |

After an accident look for bleeding first, even if the pulse is slow.`, q: {q: 'Legs without tone and reflexes one day after a fall. Does this exclude a cord injury?', o: ['No, it fits spinal shock', 'Yes, cord lesions are always spastic', 'Yes, it must be Guillain-Barré', 'Only if the arms are normal'], a: 'No, it fits spinal shock', w: 'Spasticity needs weeks to appear.'}},
   {h: 'The bladder', v: {f: 'sc-bladder-3d', cap: 'Handheld ultrasound of a very full bladder (healthy volunteer). The device outlines it in blue: 743 mL or more.'}, p: `In the acute phase the bladder does not contract. It fills, and later it overflows. The patient may only tell you about **wet clothes**, not about retention.

So measure: scan the bladder after voiding, or pass a catheter. Note the volume, and whether the patient **felt** the catheter.

Later, a lesion above the sacral cord gives a small, reflex bladder that empties by itself. A lesion of the conus or the roots leaves it floppy. More in [[The autonomic nervous system::course.html#anat/20]].`}],
  k: ['Both legs, a sensory level, new bladder trouble: the cord until shown otherwise.', 'The lost reflex marks the level. The sensory level is only the lowest possible place.', 'Early cord lesions can be floppy: spinal shock.', 'Low pressure with a slow pulse: neurogenic shock, lesion at or above T6.'],
  x: [{q: 'A man has weak stiff legs and a sensory level at the navel (T10). Which request is best?', o: ['MRI of the whole spine', 'MRI of the lumbar spine', 'MRI at T10 only', 'CT of the brain'], a: 'MRI of the whole spine', w: 'The lesion is at T10 or higher. A scan limited to one part can miss it, and there may be more than one lesion.'}, {q: 'After a dive into shallow water: BP 80/40, pulse 46, warm legs, no movement in the legs. Bleeding has been excluded. The low pressure is due to', o: ['Loss of sympathetic tone', 'Hidden loss of blood', 'Damage to the heart muscle', 'Loss of spinal reflexes'], a: 'Loss of sympathetic tone', w: 'Neurogenic shock: low pressure, slow pulse, warm skin. Lost reflexes are spinal shock and do not lower the pressure.'}, {q: 'Pain and temperature are lost over both arms and shoulders. The trunk and the legs feel normal. Where is the lesion?', o: ['Centre of the cervical cord', 'Front of the thoracic cord', 'Dorsal columns', 'Cauda equina'], a: 'Centre of the cervical cord', w: 'A loss with an upper and a lower edge is suspended: only the crossing fibres are cut.'}],
  r: [['Queensland Spinal Cord Injuries Service. Spinal and neurogenic shock', 'https://qscis.health.qld.gov.au/resources/cardiovascular/spinal-and-neurogenic-shock/'], ['Moreira et al. Brown-Séquard syndrome after a stab wound. Cureus 2023', 'https://doi.org/10.7759/cureus.46917'], ['van der Graaf et al. SPIDER lumbar spine MRI. Scientific Data 2024', 'https://doi.org/10.1038/s41597-024-03090-w']]}]},

{n: 'Diagnose', d: 'Pressure from outside, or disease inside.', l: [
 {t: 'Something presses on the cord', m: 14, g: ['Name the five main causes of cord compression', 'Know the pain that warns you before the legs fail', 'Choose the right scan and the right speed'],
  s: [
   {h: 'One question first: is it compressed?', v: {f: 'sc-mscc-sag', cap: 'Real T2 scan: tumour in T6, T7 and T8 with spread into the canal (red arrow). The bright fluid is gone there and the cord is flat.'}, p: `For every suspected cord lesion the first question is not "which disease?" but **"does something press on it?"**. Pressure can be removed, and time counts.

**MRI** answers this. Look at the bright fluid on T2: if it is gone at one place, look at what lies there.

| What presses | Clue |
| Tumour | Known cancer, night pain |
| Disc | Exactly at a disc, vertebrae healthy |
| Abscess | Back pain, high CRP, a way in for bacteria |
| Haematoma | Sudden pain, blood thinner, recent needle in the back |
| Bone | Accident, or thin bone |`},
   {h: 'Tumour: metastatic cord compression', v: {f: 'sc-mscc-ct', cap: 'The same level (T10) three times. Red arrows: tumour in the canal. Clear on MRI, less clear on contrast CT, hard to see on plain CT.'}, p: `Most come from a metastasis in the vertebra that grows backwards. Pain comes before weakness. NICE lists the warning pain in a person with cancer, now or in the past:

- Severe and does not let go, or gets worse week by week
- Worse at **night**
- Worse on **coughing or straining**
- Worse on standing and moving
- Tender over one vertebra

| Situation | Speed of MRI |
| This pain **and** weak legs, gait, numbness or bladder | As soon as possible, always within **24 hours** |
| This pain only | Within **1 week** |

Scan the **whole spine**: metastases often sit in [[several places::fig:sc-mets-pet~The same patient as above: CT, PET and both combined. The bright areas are active metastases, mostly in the thoracic vertebrae.]]. Do **not** use a plain X-ray to rule it out.`, q: {q: 'A man with prostate cancer has had night pain between the shoulder blades for two weeks. His legs and bladder are normal. When does he need an MRI?', o: ['Within one week', 'Only if his legs become weak', 'Never, an X-ray is enough', 'In three months'], a: 'Within one week', w: 'Pain alone suggests spinal metastases: MRI within a week. If any cord sign appears, it becomes 24 hours.'}, d: `The six-step **Bilsky scale** describes how far tumour has gone on axial T2 MRI: 0 is bone only, 1a to 1c touch the sac and then the cord, 2 presses the cord with some fluid still visible, 3 presses with no fluid left. Grades 2 and 3 are high grade, and surgery is considered before radiotherapy.`},
   {h: 'Disc, narrow canal, fracture', v: {f: 'sc-burst', cap: 'Burst fracture on CT (A, B) and MRI (C, D): the back wall of the vertebra is pushed into the canal.'}, p: `**Disc.** In the neck and chest a central disc hits the [[cord::fig:sc-tdisc~Two side views of a disc extrusion at T10/11 that bends the cord backwards.]]. In the low back it hits roots.

**Burst fracture.** The vertebra breaks under a load from above, for example a fall on the feet. Its **back wall** enters the canal. A simple wedge fracture leaves the back wall intact.

**Dislocation.** Follow the line along the back of the vertebral bodies. A [[step::fig:sc-dislocation~CT of the neck: the line breaks between C5 and C6.]] means that the spine is unstable.

**Central cord syndrome.** An older person with a [[narrow neck canal::fig:sc-central~The cord is squeezed between C4 and C6, most at C4/5. The patient had central cord syndrome after a motorbike accident.]] falls and bends the neck backwards. The hands and arms are much weaker than the legs. There may be no fracture at all.`, tool: {n: 'Try it: real lumbar MRI', d: 'Compare the open canal with a disc and with a slipped vertebra.', h: 'lab.html#cordem/spine/narrow'}},
   {h: 'Abscess: the one that is missed', v: {f: 'sc-abscess', cap: 'Real MRI: an abscess behind the sac over several levels (yellow arrow).'}, p: `Bacteria reach the epidural space through the blood or from an infected disc. **Staphylococcus aureus** causes most cases.

Books teach a triad: back pain, fever, weakness. In a recent hospital series only about **1 in 10** had all three, and 7 in 10 were diagnosed late. Pain was present in 9 of 10.

So look for **risk**: diabetes, dialysis, a line or catheter, injected drugs, skin infection, recent spine surgery. And measure **CRP or ESR**: they are nearly always raised.

- MRI with contrast. See the pus on an [[axial slice::fig:sc-abscess-ax~The same patient, axial view: the collection behind the sac (yellow arrow).]]
- Blood cultures, then antibiotics at once if there are neurological signs or sepsis
- **No lumbar puncture**: it can spread the pus
- Call the surgeon on the same day

In Saudi Arabia also ask about raw milk and livestock (**brucellosis**) and about **tuberculosis**. Both like the spine and grow slowly.`, q: {q: 'A woman with diabetes has severe back pain at one spot, no fever, CRP 150. Her legs are normal. What next?', o: ['Urgent MRI of the spine with contrast', 'Painkillers and review in six weeks', 'Lumbar puncture', 'Lumbar X-ray only'], a: 'Urgent MRI of the spine with contrast', w: 'Risk plus local pain plus a high CRP is enough. Do not wait for fever or weakness.'}},
   {h: 'Haematoma: the stroke mimic', v: {f: 'sc-sedh-mri', cap: 'STIR images. A: blood behind the cord from C4 to T2 on admission (red arrowheads). B: four days later it is much smaller.'}, p: `Sudden sharp pain in the neck or back, then weakness within minutes to hours. Typical patients take a **blood thinner**, have a clotting problem, or had a spinal needle or catheter. It can also happen without a cause.

It may weaken only **one side** and look like a stroke. Clues: neck pain, face normal, no speech problem. Thrombolysis would make it worse. On CT the clot can be visible as a [[grey-white band::fig:sc-sedh-ct~Contrast CT of the same patient. Red arrowheads: dense blood behind the cord.]].

Reverse the anticoagulant and call the surgeon. With weakness, most need the clot removed urgently.`}],
  k: ['First question: is the cord compressed? MRI answers it. CT is only for patients who cannot have MRI.', 'Cancer plus cord signs: whole-spine MRI within 24 hours. Pain only: within a week.', 'Abscess: risk, local pain and a high CRP. Do not wait for fever.', 'Neck pain with one-sided weakness and a normal face: think of an epidural haematoma.'],
  x: [{q: 'A woman of 55, treated for breast cancer, has a belt-like chest pain and has been unsteady for two days. The X-ray of the spine is normal. What is right?', o: ['MRI of the whole spine within 24 hours', 'The normal X-ray excludes metastases', 'Bone scan next month', 'Physiotherapy first'], a: 'MRI of the whole spine within 24 hours', w: 'Gait trouble is a cord sign. An X-ray cannot rule out metastases or compression.'}, {q: 'A man on warfarin wakes with severe neck pain. One hour later the right arm and leg are weak. Face and speech are normal. Before thrombolysis you should think of', o: ['Spinal epidural haematoma', 'Bell palsy on the right side', 'Myasthenia gravis', 'Migraine with aura'], a: 'Spinal epidural haematoma', w: 'Neck pain and a spared face do not fit a usual hemisphere stroke.'}, {q: 'Which finding on MRI speaks for infection rather than metastasis?', o: ['The disc between two sick vertebrae is destroyed', 'Several vertebrae are sick, the discs are healthy', 'A single pedicle is missing', 'The cord is flat'], a: 'The disc between two sick vertebrae is destroyed', w: 'Bacteria cross the disc. Tumour usually spares it.'}],
  r: [['NICE NG234. Spinal metastases and metastatic spinal cord compression. 2023', 'https://www.nice.org.uk/guidance/ng234'], ['Durant et al. Diagnostic delays in spinal epidural abscess. West J Emerg Med 2025', 'https://doi.org/10.5811/westjem.24985'], ['Bond and Manian. Spinal epidural abscess, a review. BioMed Res Int 2016', 'https://doi.org/10.1155/2016/1614328'], ['He et al. Spinal epidural haematoma mistaken for stroke. Front Med 2026', 'https://doi.org/10.3389/fmed.2026.1802695']]},
 {t: 'Cauda equina and conus', m: 11, g: ['Ask the five questions that find cauda equina syndrome', 'Use the bladder scan without being fooled by it', 'Know the time limits for MRI and surgery'],
  s: [
   {h: 'Roots, not cord', v: {f: 'sc-ces-sag', cap: 'Real T2 scan: a large L4/5 disc (arrow) blocks the bright fluid. The patient was an adolescent with cauda equina syndrome.'}, p: `Below L1 to L2 the canal holds only roots: the **cauda equina**. They carry the legs, the skin you sit on, the bladder, the bowel and sexual function.

The usual cause is a large [[central disc::fig:sc-ces-gas~Another patient, T2 side and axial view: disc material at L4/5 lies inside the sac and pushes the roots aside.]] at L4/5 or L5/S1. Others: tumour, abscess, haematoma, fracture, a slipped vertebra in a narrow canal.

It is rare: about 1 to 3 in 100,000 people a year. Back pain is very common. So you will find it only if you **ask**.`, q: {q: 'Why can a disc at L4/5 not cause an upgoing plantar?', o: ['The cord ends higher up', 'The disc is too small', 'Plantars belong to the brain only', 'The dura protects the cord'], a: 'The cord ends higher up', w: 'Only roots pass L4/5, so all signs are lower motor neuron.'}},
   {h: 'Five questions', v: {lab: 'cordem/spine/disc', s: 7, show: 1, cap: 'Another real patient, herniation graded at L4/5. Outlines from the dataset: disc yellow, canal blue. Scroll and see how wide the disc is.'}, p: `The English national pathway (GIRFT 2023) asks for an **emergency** referral if back or leg pain comes with any of these, new within two weeks:

1. **Urine:** hard to start, or the flow is not felt
2. **Saddle:** numb or different round the anus, the perineum or the genitals, even a small patch
3. **Legs:** severe or growing weakness on both sides
4. **Bowel:** fullness of the rectum is not felt
5. **Sex:** no erection or ejaculation, or no vaginal feeling

Warning before the storm: sciatica that is suddenly on **both sides**. Refer it urgently, and tell the patient which signs mean "come now".

! Use plain words: "Does it feel normal when you wipe yourself?" Offer a chaperone, and write down the answers and the time.`, q: {q: 'Sciatica on both legs since yesterday. Urine, saddle, bowel and sexual function are normal, power is full. What is right?', o: ['Urgent referral and clear warning signs', 'Painkillers only, sciatica is harmless', 'Emergency surgery today', 'Lumbar puncture'], a: 'Urgent referral and clear warning signs', w: 'This is a warning sign, not yet the syndrome. He must know what to watch for.'}},
   {h: 'The bladder scan can fool you', v: {f: 'sc-bladder-us', cap: 'Ultrasound of a full bladder in two planes with callipers: 401 mL (healthy volunteer).'}, p: `Measure the volume **after** the patient has tried to empty the bladder.

| Left after voiding | Meaning |
| Over 200 mL | The syndrome is about 20 times more likely |
| Under 200 mL | Does **not** rule it out: 60% of those who had emergency surgery were here |
| Over 600 mL | Pass a catheter now; ask if it is felt |

So the scan adds weight, but it never cancels the MRI.

Test pinprick round the anus on both sides and write it down. A finger in the rectum is **not needed** to decide about the MRI.`},
   {h: 'Conus or cauda?', v: {f: 'sc-mogad-sag', cap: 'Real T2 scan of a long inflammation inside the cord (MOGAD). In this patient it went down to the conus. Nothing presses from outside.'}, p: `| | Conus | Cauda equina |
| Start | Sudden | Often over days |
| Pain | Little | Strong, down the legs |
| Saddle | Same on both sides | Uneven |
| Legs | Nearly normal | Weak, floppy, uneven |
| Bladder | Early | Later |

Many patients have both, because a lesion at L1 catches cord and roots together. Do not lose time on the difference. The first step is the same.`, tool: {n: 'Try it: levels 3 and 4', d: 'Two patients with the same bladder and different legs.', h: 'lab.html#cordem/level/l3'}},
   {h: 'The clock', v: {f: 'sc-disc-out', cap: 'The disc pieces removed from the canal of a patient with cauda equina syndrome. Scale in centimetres.'}, p: `- **MRI within 4 hours** of the request, day or night. No need to ask the surgeon first. Keep the patient nil by mouth
- **Incomplete** (still passes urine, but it feels wrong): operate as quickly as possible
- **Retention** with overflow and no pain: operate within 24 hours of the MRI. About 70% still benefit

Afterwards: check that the bladder empties, teach self-catheterisation if it does not, and offer help with bowel and sexual function. These problems can last, and patients rarely start the topic.`, d: `These times come from the English pathway. The research behind them is weaker than the numbers suggest: studies agree that early is better than late, but not on one exact hour. In [[this patient::fig:sc-ces-seq~T2 side view and axial view: a disc fragment had moved behind the sac at L4/5 and nearly filled the canal.]] the fragment lay behind the sac, where it can look like a tumour.`}],
  k: ['Ask about urine, saddle, legs, bowel and sex in every bad back.', 'A small residual volume does not rule it out.', 'MRI within 4 hours of the request.', 'Operate while the patient can still pass urine.'],
  x: [{q: 'Back pain, numb saddle on the left, slow urine stream since this morning. 110 mL left after voiding. What next?', o: ['Emergency MRI', 'Discharge, the volume is normal', 'MRI in two weeks', 'Wait for retention'], a: 'Emergency MRI', w: 'Two new symptoms are enough. Most patients who needed emergency surgery had less than 200 mL.'}, {q: 'Which sign does NOT fit a pure cauda equina lesion?', o: ['Brisk knee jerks with clonus', 'Lost ankle jerks', 'Numb perineum', 'Foot weakness on both sides'], a: 'Brisk knee jerks with clonus', w: 'Clonus is an upper motor neuron sign. Look at the cord above.'}, {q: 'A patient cannot pass urine, the scan shows 750 mL. The MRI is ready in one hour. What now?', o: ['Catheter now, and note if it is felt', 'Wait for the MRI, then catheter', 'Give a diuretic and scan again', 'Press on the bladder from above'], a: 'Catheter now, and note if it is felt', w: 'Overstretching harms the bladder wall. Whether the catheter is felt tells you about the sacral roots.'}],
  r: [['GIRFT. National suspected cauda equina syndrome pathway. 2023', 'https://spinal.co.uk/wp-content/uploads/2023/08/National-Suspected-Cauda-Equina-Pathway-February-2023-FINAL-V1-1.pdf'], ['Aduri et al. Cauda equina syndrome, a review. Cureus 2026', 'https://doi.org/10.7759/cureus.108930'], ['Moussa et al. Large central disc in an adolescent. Int J Surg Case Rep 2021', 'https://doi.org/10.1016/j.ijscr.2020.12.066']]},
 {t: 'Not compressed: disease inside the cord', m: 14, g: ['Use the time course to choose between infarct, inflammation and slow disease', 'Read where the lesion sits on the axial MRI', 'Send the right tests before treatment changes them'],
  s: [
   {h: 'Time tells you most', v: {f: 'sc-aorta', cap: 'Real CT of a patient of 80 with sudden back pain and paralysed legs. Red arrow: blood in the wall of the aorta.'}, p: `The MRI shows no pressure. Now ask: **how long did it take to reach the worst point?**

| Time to the worst point | Think of |
| Minutes to 12 hours | Infarct, bleeding |
| One day to three weeks | Inflammation or infection |
| Weeks to months, or in steps | Dural fistula, B12, copper, tumour |

Then look at the axial T2 slice and ask **where** the bright signal lies: front, back, centre or edge. Time plus place gives the diagnosis in most patients.`, q: {q: 'Legs weak within 40 minutes, with sudden back pain. No compression on MRI. Most likely?', o: ['Cord infarct', 'MS relapse', 'B12 deficiency', 'NMOSD'], a: 'Cord infarct', w: 'Inflammation does not reach its worst point in under an hour.'}},
   {h: 'Front: infarct', v: {f: 'sc-infarct-snake', cap: 'Real scans. B: two faint bright dots in the front half of the cord (the green arrows point at the cord). C: bright on diffusion.'}, p: `The anterior spinal artery fails. Power and pain sensation go, **vibration stays**. In a series of 133 patients with spontaneous infarct, 77% were at their worst within **12 hours** and 72% had severe pain at the start.

On MRI: a thin bright [[pencil line::fig:sc-infarct-sag~STIR side view: bright signal at the front of the lower cord (dashed arrow).]] at the front, and two dots called owl or snake eyes. [[Diffusion::fig:sc-infarct-dwi~Diffusion side view and pairs of axial slices (diffusion left, T2 right) from T10 to T12.]] helps. A dead piece of the vertebral body next to it is strong proof.

**The first MRI was normal in 24%.** Repeat it.

! Pain in the chest or back plus sudden weak legs: measure the pressure in both arms and get a CT angiogram of the aorta.`},
   {h: 'Centre and long: NMOSD and MOGAD', v: {f: 'sc-nmosd', cap: 'NMOSD. A: a bright lesion inside the cord from C2 to C5. B: part of it takes up contrast (arrows).'}, p: `**Long** means three or more vertebral segments. A long lesion in an adult is seldom MS.

| | MS | NMOSD | MOGAD |
| Length | [[About one segment::fig:sc-ms-cord~MS: a short lesion in the right half of the thoracic cord (arrows), with a little shrinking.]] | Long | Long, sometimes several |
| Place | Side or back edge | Centre | Centre, [[H sign::fig:sc-mogad-h~The grey matter is bright and draws a letter H (arrow).]], conus |
| Other clues | Eye, brainstem | Hiccups, vomiting, severe eye attack | Child or young adult, swollen optic discs |

Send **AQP4 and MOG antibodies** (cell-based test) from blood, if you can before steroids or plasma exchange.

- **NMOSD** with AQP4: one typical attack plus the antibody is enough, if nothing explains it better
- **MOGAD**: a typical attack plus a clear positive test, again if nothing explains it better. A low positive also needs a negative AQP4 test and a supporting sign, for example an H sign or a conus lesion

Long-term treatment is in [[Not MS: the mimics::course.html#ms/5]].`, q: {q: 'A MOG test comes back low positive. The cord lesion is one segment long at the back edge, and there are typical MS lesions in the brain. What is right?', o: ['MS is still more likely', 'It is MOGAD for certain', 'It must be NMOSD', 'It must be an infarct'], a: 'MS is still more likely', w: 'Low titres are often false. The 2023 criteria then ask for a supporting feature and no better diagnosis.'}},
   {h: 'Back: B12, copper, laughing gas', v: {f: 'sc-b12-ax', cap: 'Axial T2 at C2/3: a bright upside-down V at the back of the cord (arrow), the dorsal columns. The cause was nitrous oxide.'}, p: `Tingling feet, unsteady with eyes closed, vibration lost. Then stiff legs, because the lateral columns follow. The peripheral nerves often suffer too: **ankle jerks lost, plantars up**.

On the side view the signal can be [[long::fig:sc-b12-sag~STIR side view of the same patient: bright signal in the cord of the neck (arrow).]]. On axial T2 both dorsal columns are bright and look like an [[upside-down V::fig:sc-b12-v~C5 level: T2 on the left, T1 with contrast on the right. Arrows: both dorsal columns.]].

- A low-normal B12 does not exclude it: measure **methylmalonic acid**
- Ask about stomach surgery, metformin, a vegan diet and **nitrous oxide** (it switches B12 off)
- If B12 is fine, measure **copper**

Do not wait for all results: give B12 by injection. Plans differ. One is 1000 micrograms every other day for two weeks, then monthly. In Britain: every other day until there is no further improvement, then every two months.`, tool: {n: 'Try it: front or back?', d: 'Put the infarct and the B12 cord side by side.', h: 'lab.html#cordem/pics/compare'}},
   {h: 'Swollen cord with dark dots: dural fistula', v: {f: 'sc-avf-mri', cap: 'Real T2 scan: swollen cord from T6 to the conus and dark curls in the fluid (arrows). They were missed at first.'}, p: `An artery drains straight into a vein on the dura. The veins of the cord become overfull and the cord swells. Typical: a middle-aged or older **man** whose legs get slowly worse over months.

It looks like a long myelitis. The clue is **dark dots and curls** in the fluid behind the cord: widened veins. In the patient shown here steroids were given and he became worse within two days. The fistula was then found by [[angiography::fig:sc-avf-dsa~Catheter angiogram: the fistula at T5/6 (arrow) and the winding veins along the cord.]].

It can be closed by surgery or through a catheter. In half of the patients the diagnosis takes more than 15 months.`, q: {q: 'A man of 63 with a "long myelitis" got worse after steroids. What do you look for on the old MRI?', o: ['Dark vessels around the cord', 'A fracture of the back wall', 'Small lesions in the brain', 'A disc behind the sac'], a: 'Dark vessels around the cord', w: 'Flow voids point to a dural fistula. Ask for spinal angiography.'}},
   {h: 'Infection and the work-up', v: {f: 'sc-brucella', cap: 'Bright signal in the cord at T11 on the axial view (A) and from T10 to T12 (B). The cause was brucellosis.'}, p: `Myelitis can come from an infection, or follow one. Think of varicella zoster (look for the rash), HIV, syphilis, tuberculosis and, in our region, **brucellosis** and schistosomiasis.

First tests when no pressure is found:

1. MRI of the **brain and whole cord** with contrast
2. Blood: AQP4, MOG, B12, HIV, syphilis, ANA, CRP; Brucella if there is contact
3. **Lumbar puncture**: cells, protein, glucose, bands, virus PCR, cultures

If inflammation is likely and infection is not: methylprednisolone 1 g a day into a vein for 3 to 5 days. If the attack is severe or does not respond in the first days, start **plasma exchange** early.`}],
  k: ['Worst within 12 hours: infarct. Days: inflammation. Months: fistula, B12, tumour.', 'Front infarct, back B12, centre and long NMOSD or MOGAD, short and at the edge MS.', 'A normal first MRI does not exclude an infarct.', 'Look for dark vessels before you give steroids for a "long myelitis".'],
  x: [{q: 'A student has tingling legs and a positive Romberg test. She uses laughing gas at weekends. B12 is just normal. Next test?', o: ['Methylmalonic acid', 'Spinal angiography', 'MOG antibody', 'Nerve biopsy'], a: 'Methylmalonic acid', w: 'Nitrous oxide makes B12 inactive, so the level can look normal while the cells lack it.'}, {q: 'A woman of 30: vomiting for a week, then weak legs with a lesion from C3 to T2. Methylprednisolone for two days has not helped. Next?', o: ['Plasma exchange', 'Interferon beta', 'Another two weeks of waiting', 'Spinal surgery'], a: 'Plasma exchange', w: 'This looks like NMOSD. In retrospective studies an early start went with far better recovery.'}, {q: 'Which patient needs a CT angiogram of the aorta now?', o: ['Tearing back pain, legs paralysed in 20 minutes', 'Tingling feet for three months', 'Stiff legs that have grown worse over a year', 'Numb hands after a week of flu'], a: 'Tearing back pain, legs paralysed in 20 minutes', w: 'A dissection can block the arteries to the cord.'}],
  r: [['Zalewski et al. Spontaneous spinal cord infarction: criteria. JAMA Neurol 2019', 'https://doi.org/10.1001/jamaneurol.2018.2734'], ['Wingerchuk et al. NMOSD criteria. Neurology 2015', 'https://doi.org/10.1212/WNL.0000000000001729'], ['Banwell et al. MOGAD criteria. Lancet Neurol 2023', 'https://doi.org/10.1016/S1474-4422(22)00431-8'], ['Bernetti et al. Subacute combined degeneration. Brain Sci 2025', 'https://doi.org/10.3390/brainsci15090972']]}]},

{n: 'Manage', d: 'The first hours and the years after.', l: [
 {t: 'Treating the cord: first hours to long-term care', m: 14, g: ['Run the first hour for any acute cord lesion', 'Know when steroids help and when they do not', 'Treat autonomic dysreflexia without waiting for help'],
  s: [
   {h: 'The first hour', v: {f: 'sc-vacuum', cap: 'A rescue exercise with a mannequin on a vacuum mattress. The spine is kept in line while the body is moved.'}, p: `The same list for every acute cord lesion:

1. **Airway and breathing.** A lesion at or above C5 weakens the diaphragm. Measure vital capacity and CO2, not only oxygen
2. **Circulation.** Avoid low pressure
3. **Keep the spine still** if injury or instability is possible
4. **Examine and write it down:** power, sensory level, saddle, reflexes, time
5. **Bladder:** scan or catheter
6. **MRI**, and call the surgeon or neurologist while you wait
7. **Skin:** take the patient off the hard board early

After an accident: in-line support of the neck, then CT in adults who need a scan (Canadian C-spine rule). If there are neurological signs, do an MRI too, **even when the CT is normal** (NICE NG41).`, q: {q: 'After a fall a man has weak hands. The CT of the neck shows no fracture. What next?', o: ['MRI of the neck', 'Remove the collar and discharge', 'Repeat the CT next week', 'Nerve conduction studies'], a: 'MRI of the neck', w: 'Central cord syndrome often has no fracture. The CT does not show the cord.'}},
   {h: 'Steroids: three different answers', v: {f: 'sc-sci-c34', cap: 'Real T2 scan: cord injury at C3 to C4 after an accident.'}, p: `| Cause | Steroid? |
| **Tumour** with neurological signs | Yes: dexamethasone 16 mg now, then 16 mg a day. Taper after surgery or from the start of radiotherapy |
| **Tumour** without neurological signs | Not routine. NICE allows it for severe pain or a blood cancer |
| **Inflammation** | Yes: methylprednisolone 1 g a day for 3 to 5 days, early plasma exchange if severe |
| **Injury** | Not routine, see below |
| **Abscess, fistula** | No. A fistula can get worse |

**Injury.** NICE says do not use methylprednisolone to protect the cord. The American neurosurgeons (2013) also advise against it. AO Spine (2017) keeps it as a weak option: a 24-hour infusion if started **within 8 hours**, not later and not for 48 hours. So follow your trauma centre.

If the scan suggests a new **lymphoma or myeloma** and there are no neurological signs, ask the haematologist before you give a steroid.`, q: {q: 'A driver with a complete cord injury arrives 12 hours after the crash. High-dose methylprednisolone?', o: ['No, do not give it', 'Yes, for 24 hours', 'Yes, for 48 hours', 'Yes, but as tablets'], a: 'No, do not give it', w: 'Even the guideline that allows it stops at 8 hours.'}},
   {h: 'Take the pressure off', v: {f: 'sc-mscc-after', cap: 'Five years after surgery and radiotherapy for a T2 metastasis: the canal is open. Compare with the scan at the start (tap in the text).'}, p: `**Injury.** Decompress within **24 hours** at any level: a strong recommendation of AO Spine in 2024. These patients were nearly three times more likely to improve by two grades or more at six months. A dislocated neck is sometimes [[pulled back into line::fig:sc-reduction~X-ray images before and after closed reduction of a C5/6 dislocation in an awake patient.]] first. Keep the **mean pressure** at least 75 to 80 and not above 90 to 95 mmHg for 3 to 7 days (weak evidence).

**Tumour.** From [[this::fig:sc-mscc-before~The same patient at the start: a T2 metastasis presses on the cord (blue arrow).]] to an open canal takes a team. In a trial of 101 patients, 84% could walk after surgery plus radiotherapy, against 57% after radiotherapy alone.

- Surgery as soon as possible if the patient is fit enough
- If not: radiotherapy within **24 hours**, usually a single dose of 8 Gy
- [[Focused radiotherapy::fig:sc-rt-plan~A plan for an L1 metastasis. Orange: the area that gets nearly the full dose. It bends round the cord.]] can spare the cord

**Abscess.** Antibiotics plus drainage in most. [[After drainage::fig:sc-abscess-after~The same patient as in lecture 2 after a limited operation and rinsing: the collection is gone.]] the sac opens again.

Do not refuse surgery only because the legs have been paralysed for a day or two. NICE sets **no fixed time limit** in cord compression from tumour.`},
   {h: 'The days after', v: {f: 'sc-sore', cap: 'A stage IV pressure ulcer over the sacrum, about 11 by 9 cm, in a paraplegic patient. The pen lines plan a skin flap.'}, p: `Much of the later harm can be prevented. Start on day one:

- **Clots:** compression devices, and heparin within 72 hours of the injury if bleeding allows
- **Skin:** turn regularly, check heels and sacrum every day, right mattress
- **Bladder:** catheter first, later intermittent catheterisation
- **Bowel:** a fixed daily programme
- **Lungs:** cough support and physiotherapy
- **Spasticity:** stretching, then drugs such as baclofen. A sudden increase means a trigger below the level: infection, stone, sore
- **Pain and mood:** ask at every visit

Contact a spinal rehabilitation centre early.`},
   {h: 'Autonomic dysreflexia', v: {f: 'sc-ad-bleed', cap: 'Real CT: a haemorrhage in the right occipital lobe after an attack of autonomic dysreflexia. The patient had a cord injury at C3 to C4.'}, p: `Weeks to years after a lesion at or above **T6**. Something irritates the body below the lesion. The sympathetic system answers without brakes and the pressure shoots up.

**Signs:** pounding headache, sweating and red skin above the lesion, pale skin below, often a slow pulse. The systolic pressure is more than **20 mmHg above the patient's own normal**. That normal is often only 90 to 110, so 150 is already a lot.

! 1. **Sit the patient up**, legs down. 2. Loosen clothes, belt, leg bag. 3. **Bladder:** kinked, full or blocked catheter? Free it or change it. No catheter: pass one. 4. **Rectum**, only if the systolic pressure is under 150: lidocaine gel, wait 3 to 5 minutes, then check for hard stool. 5. Skin: sore, ingrown nail. Measure the pressure every 1 to 2 minutes.

If the systolic pressure stays at **150 or more**, give a fast, short-acting drug such as nitrate paste or nifedipine **before** you lay the patient down to check the rectum. No nitrate within 24 hours of **sildenafil** or 48 hours of tadalafil. Watch for at least 2 hours afterwards.`, q: {q: 'A woman with a C7 injury has a headache and 165/95. Usual pressure 95/60. Her nurse lays her flat. What do you say?', o: ['Sit her up and check the catheter', 'Keep her flat, raise the legs', '165 is acceptable, wait', 'Give a painkiller only'], a: 'Sit her up and check the catheter', w: 'Lying flat raises the pressure in the head further. 165 is 70 above her normal.'}, tool: {n: 'Try it: eight emergencies', d: 'Decide what to do in the first hour. Case 8 is a dysreflexia.', h: 'lab.html#cordem/cases'}}],
  k: ['Breathing, pressure, still spine, bladder, MRI, surgeon.', 'Dexamethasone for tumour, methylprednisolone for inflammation, neither as routine for injury.', 'Decompress an injured cord within 24 hours.', 'Dysreflexia: sit up, loosen, bladder. Still 150 or more: a drug first, then the bowel.'],
  x: [{q: 'Metastatic compression at T8. The patient is too frail for surgery. What is the plan?', o: ['Dexamethasone and radiotherapy within 24 hours', 'Dexamethasone and radiotherapy in two weeks', 'Dexamethasone alone, no radiotherapy', 'Bed rest and strong painkillers only'], a: 'Dexamethasone and radiotherapy within 24 hours', w: 'NICE: as soon as possible and within 24 hours, usually one dose of 8 Gy. Exceptions are long complete paralysis with controlled pain, or a very poor prognosis.'}, {q: 'Six hours after a neck injury: BP 84/50, pulse 50, no bleeding found. Which goal is right?', o: ['Mean pressure at least 75 to 80 mmHg', 'Systolic pressure under 90 mmHg', 'Mean pressure above 110 mmHg', 'No goal in the first day'], a: 'Mean pressure at least 75 to 80 mmHg', w: 'And not above 90 to 95. His mean pressure is now about 61.'}, {q: 'A man with a T4 injury has more spasms since yesterday and feels unwell. What do you do first?', o: ['Look for infection, stone, stool or a sore', 'Double the baclofen and see him in a week', 'Order an MRI of the brain', 'Stop the physiotherapy'], a: 'Look for infection, stone, stool or a sore', w: 'He cannot feel pain below the level. More spasms may be the only sign.'}],
  r: [['Fehlings et al. Timing of surgery in acute spinal cord injury. Global Spine J 2024', 'https://doi.org/10.1177/21925682231181883'], ['Kwon et al. Blood pressure in acute spinal cord injury. Global Spine J 2024', 'https://doi.org/10.1177/21925682231202348'], ['NICE NG41. Spinal injury: assessment and initial management', 'https://www.nice.org.uk/guidance/ng41'], ['Paralyzed Veterans of America. Autonomic dysreflexia guideline. 2020', 'https://pva.org/wp-content/uploads/2021/09/CPG_Autonomic-Dysreflexia_2025_digital_03.26-.pdf']]}]},
]};
