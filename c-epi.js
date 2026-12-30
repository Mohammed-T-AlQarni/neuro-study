/* Course: epilepsy. Seizure names follow the ILAE 2025 update; status epilepticus doses follow the American Epilepsy Society algorithm. */
(window.COURSES = window.COURSES || {}).epi = {n: 'Epilepsy and EEG', short: 'Epilepsy', lead: 'Eight lectures: how a seizure starts, how to name it, where it comes from, how to read the EEG, and how to treat it from the first visit to status epilepticus.',
note: 'Seizure classification: ILAE 2025. Status epilepticus: American Epilepsy Society algorithm (2016) and the ESETT trial. Medicine choices agree with NICE NG217 and WHO 2023. Doses are for study; check your local protocol.',
units: [
{n: 'Understand', d: 'Mechanism, names and location.', l: [
 {t: 'What a seizure is', m: 10, g: ['Define seizure, epilepsy and provoked seizure', 'Explain how a neuron and a network become excitable', 'List the main causes by age'],
  s: [
   {h: 'Three definitions', v: {f: 'eeg-gtc', cap: 'A generalised tonic-clonic seizure starting on EEG (arrows). The thick black part is muscle.'}, p: `- **Seizure**: brief signs or symptoms from abnormal, excessive, synchronous firing of neurons.
- **Provoked seizure**: caused by something acute, such as low glucose, low sodium, alcohol withdrawal, or a stroke or head injury within the past week.
- **Epilepsy**: a lasting tendency to unprovoked seizures. Diagnose it after **two unprovoked seizures more than 24 hours apart**, or **one** with a recurrence risk of about **60% or more**, or an epilepsy syndrome.

About one in ten people has a seizure in their lifetime. Fewer than one in twenty-five develops epilepsy.`},
   {h: 'One neuron', v: {hh: 6, cap: ''}, p: `The basic event is a long, large depolarisation with a burst of spikes: the **paroxysmal depolarising shift**. On EEG it appears as a **spike**.

Things that push a neuron there:

- Faulty **sodium** or **potassium** channels (genetic epilepsies).
- High potassium around the cell.
- Too much **glutamate**, too little **GABA**.`},
   {h: 'A network', v: {f: 'os-psp', cap: 'Every neuron adds up excitation and inhibition. In epilepsy the balance tips.'}, p: `A healthy brain surrounds an active spot with inhibition. When that ring fails, neighbours join, and thousands of cells fire **together**.

- **Focal**: starts in one network on one side.
- **Generalised**: involves both hemispheres from the start, through loops between thalamus and cortex. These loops use **T-type calcium channels**, which **ethosuximide** blocks.

Seizures usually stop by themselves within two minutes. When the stopping mechanism fails, it is status epilepticus.`, q: {q: 'Ethosuximide works in absence epilepsy because it blocks', o: ['T-type calcium channels in the thalamus', 'Sodium channels in the cortex', 'Glutamate receptors', 'GABA breakdown'], a: 'T-type calcium channels in the thalamus', w: 'They drive the 3 per second rhythm between thalamus and cortex.'}},
   {h: 'Causes', v: {f: 'hs', cap: 'Hippocampal sclerosis (circle): small and bright. The commonest finding in adults with drug-resistant focal epilepsy.'}, p: `The ILAE groups: **structural, genetic, infectious, metabolic, immune, unknown**.

| Age | Common causes |
| Newborn | Lack of oxygen, haemorrhage, infection, low glucose |
| Child | Genetic syndromes, fever, malformations |
| Young adult | Genetic generalised epilepsy, trauma, alcohol |
| Over 60 | **Stroke**, tumour, dementia |

Worldwide, **neurocysticercosis** is a leading preventable cause.`}],
  k: ['Epilepsy: two unprovoked seizures, or one with a high risk of another.', 'Seizures need excitable cells and failed inhibition.', 'Thalamus and cortex loops make absence seizures.', 'New epilepsy after 60: think stroke first.'],
  x: [{q: 'A man has a seizure 24 hours after his last drink, with tremor and sweating. This is', o: ['A provoked seizure', 'Epilepsy', 'A focal epilepsy', 'Syncope'], a: 'A provoked seizure', w: 'Treat withdrawal with benzodiazepines and thiamine. Long-term antiseizure drugs are not needed.'}, {q: 'One unprovoked seizure, and MRI shows an old cortical stroke. Is it epilepsy?', o: ['Yes, the recurrence risk is over 60%', 'No, two seizures are always required', 'Only if EEG is abnormal', 'Only in children'], a: 'Yes, the recurrence risk is over 60%', w: 'A remote structural cause raises the risk enough to diagnose and treat.'}, {q: 'Commonest cause of new epilepsy after 60', o: ['Cerebrovascular disease', 'Genetic', 'Meningitis', 'Alcohol'], a: 'Cerebrovascular disease', w: 'Stroke is the leading known cause in older adults.'}]},
 {t: 'Naming seizures: ILAE 2025', m: 11, g: ['Classify any seizure in three steps', 'Test consciousness properly', 'Recognise the main generalised types'],
  s: [
   {h: 'The map', v: {f: 'ilae', cap: 'The basic version of the 2025 classification.'}, p: `Three steps:

1. **Where does it start?** Focal, generalised, unknown, or unclassified.
2. **If focal or unknown: is consciousness preserved or impaired?**
3. **Describe what you see**, in the order it happens.

New in 2025: "consciousness" replaces "awareness", "with or without observable manifestations" replaces "motor or non-motor onset", and signs are written **in order with arrows**.`},
   {h: 'Testing consciousness', v: {f: 'ilae2', cap: 'The expanded version adds the generalised seizure types and detailed description.'}, p: `Consciousness has two parts, and you test both:

- **Awareness**: can they recall what happened during it?
- **Responsiveness**: could they answer or follow a command at the time?

If either is impaired, the seizure is with **impaired consciousness**.

! Teach the family to do this: "Say a word, ask him to raise a hand, film it." One phone video is worth more than an hour of history.`, q: {q: 'She remembers the whole attack but could not follow commands during it, and her language was normal before. It is classified as', o: ['Needs careful judgement: check whether she could not speak or move', 'Always preserved consciousness', 'Always generalised', 'A functional seizure'], a: 'Needs careful judgement: check whether she could not speak or move', w: 'Aphasia or paralysis during a seizure can block a response while awareness is intact. The 2025 guide warns about exactly this.'}},
   {h: 'Focal seizures', v: {f: 'eeg-tseiz', cap: 'A left temporal seizure: rhythmic waves start in one region (arrow) and spread.'}, p: `- **Focal, preserved consciousness**: an aura is this kind of seizure. A rising feeling in the stomach, a flash of light, a twitching thumb.
- **Focal, impaired consciousness**: staring, lip smacking, fumbling, then slow recovery.
- **Focal to bilateral tonic-clonic**: starts in one place, then spreads to both sides.

A person who has "grand mal" with a warning has a **focal** epilepsy. The drug choice depends on this.`},
   {h: 'Generalised seizures', v: {f: 'eeg-abs', cap: 'Typical absence in an 8-year-old: 3 per second spike and wave in every channel at once.'}, p: `| Type | What you see |
| Typical absence | Sudden blank of 5 to 20 seconds, no confusion after |
| Myoclonic | Shock-like jerk, awake |
| Tonic-clonic | Stiff, then jerking, 1 to 2 minutes, then deep sleep |
| Tonic | Stiffening, often from sleep |
| Atonic | Sudden drop |
| Epileptic spasms | Brief flexion in clusters, infants |

**Absence or focal impaired?** Absence is short, frequent, without aura or confusion, and brought on by deep breathing. A focal seizure is longer (30 seconds to 2 minutes), rarer, and leaves the person confused.`}],
  k: ['Start, consciousness, then describe in order.', 'Consciousness means awareness and responsiveness.', 'An aura makes it focal.', 'Absence: seconds, no confusion. Focal impaired: a minute or two, with confusion.'],
  x: [{q: 'Rising stomach feeling, then staring and lip smacking for a minute, then confusion. This is', o: ['Focal seizure with impaired consciousness', 'Typical absence', 'Generalised tonic-clonic', 'Myoclonic seizure'], a: 'Focal seizure with impaired consciousness', w: 'Aura, automatisms and slow recovery: usually temporal lobe.'}, {q: 'Which best brings on an absence seizure in clinic?', o: ['Three minutes of deep breathing', 'Standing up', 'A cold drink', 'Neck massage'], a: 'Three minutes of deep breathing', w: 'Hyperventilation triggers one in most untreated children.'}, {q: 'In ILAE 2025 the word that replaced "awareness" as the classifier is', o: ['Consciousness', 'Vigilance', 'Memory', 'Attention'], a: 'Consciousness', w: 'Defined by awareness and responsiveness together.'}],
  r: [['Beniczky et al. Updated classification of epileptic seizures. Epilepsia 2025 (open access)', 'https://doi.org/10.1111/epi.18338'], ['A practical guide to the updated seizure classification (open access)', 'https://doi.org/10.1002/epd2.70110']]},
 {t: 'Where does it start? Reading the signs', m: 11, g: ['Match signs to a lobe', 'Work out the side', 'Avoid the classic trap of frontal seizures'],
  s: [
   {h: 'The first sign is the best', v: {ctx: ['Precentral', 'Postcentral', 'Pericalcarine', 'Transverse Temporal', 'Superior Temporal'], c: '#ffb13d'}, p: `The first symptom tells where the seizure starts; later ones tell where it spreads. Always ask: "**What is the very first thing you feel?**"`},
   {h: 'Temporal lobe', v: {g: 'deep'}, p: `The commonest focal epilepsy in adults, usually from the hippocampus.

Rising stomach feeling, déjà vu, fear, a strange smell; then a stare, **lip smacking**, fumbling hands; one to two minutes; slow recovery.

**Lateral temporal**: buzzing or distorted sound first.`},
   {h: 'Frontal lobe', v: {ctx: ['Superior Frontal', 'Caudal Middle Frontal', 'Precentral', 'Paracentral'], c: '#ff6f61'}, p: `Short (under 30 seconds), many in a night, sudden start and stop, little confusion.

- **Motor strip**: jerking that marches from hand to arm to face (Jacksonian march).
- **Supplementary motor area**: one arm raised and stiff, awake.
- **Hypermotor**: wild kicking and shouting from sleep.

! These look strange and the scalp EEG can be normal. They are often called "psychological". **Same every time, from sleep, under a minute** means epilepsy until proved otherwise.`, q: {q: 'Every night: 20 seconds of thrashing and shouting, identical each time, awake at once afterwards. EEG between attacks is normal. Most likely', o: ['Frontal lobe seizures', 'Functional seizures', 'Night terrors', 'Syncope'], a: 'Frontal lobe seizures', w: 'Stereotyped, brief and from sleep. Arrange video-EEG through the night.'}},
   {h: 'Parietal and occipital', v: {ctx: ['Postcentral', 'Superior Parietal', 'Pericalcarine', 'Cuneus', 'Lingual'], c: '#4fb0ff'}, p: `- **Parietal**: tingling that spreads.
- **Occipital**: **coloured circles** in one half of vision, seconds long. Migraine aura is black-and-white zigzags that grow over 5 to 60 minutes.`},
   {h: 'Which side?', v: {f: 'eeg-fseiz', cap: 'A seizure from the right frontal region: it starts at one electrode (arrow) and grows.'}, p: `| Sign | Points to |
| One hand stiff and twisted (dystonic) | Opposite side |
| Fumbling of the other hand | Same side |
| Head forced round just before convulsion | Opposite side |
| Figure of four: one arm straight, one bent | Opposite to the straight arm |
| Weakness after (Todd) | Opposite side |
| Cannot name things after | Language side, usually left |
| Speaks normally during it | Non-language side |
| Nose wiping after | Same side as the hand |`, tool: {n: 'Try it: signs to lobe', d: 'Tick the signs of one patient and see the lobe and side light up. Then solve the five cases.', h: 'epi.html#semio'}}],
  k: ['The first symptom localises.', 'Temporal: stomach, stare, smack, slow recovery.', 'Frontal: short, nightly, bizarre, awake at once.', 'Dystonic hand and head version point to the other side.'],
  x: [{q: 'Coloured circles in the left visual field for 10 seconds. The focus is', o: ['Right occipital', 'Left occipital', 'Right temporal', 'Left parietal'], a: 'Right occipital', w: 'Elementary visual aura, opposite side.'}, {q: 'The right hand is dystonic while the left hand fumbles. The focus is probably', o: ['Left temporal', 'Right temporal', 'Left occipital', 'Right frontal'], a: 'Left temporal', w: 'Dystonia opposite, automatisms same side.'}, {q: 'After a seizure the left arm is weak for 6 hours. This is', o: ['Todd paresis, right hemisphere focus', 'Todd paresis, left hemisphere focus', 'Always a stroke', 'A functional sign'], a: 'Todd paresis, right hemisphere focus', w: 'Still image the patient if this is the first seizure.'}]}]},

{n: 'Diagnose', d: 'The first seizure, EEG and syndromes.', l: [
 {t: 'The first seizure clinic', m: 13, g: ['Take a history that separates seizure, faint and functional attack', 'Order the right tests', 'Estimate the risk of another'],
  s: [
   {h: 'The diagnosis is the history', v: {f: 'eeg-awake', cap: 'A normal EEG. Half of people with epilepsy have one on the first try.'}, p: `Ask the patient about **before** and **after**. Ask the witness about **during**. Phone them if they are not there.

1. What were you doing? Standing, asleep, at a screen?
2. First feeling?
3. What did others see, in order? Eyes open or closed?
4. How long? How did you wake? Tongue, bladder, sore muscles?
5. Any earlier jerks, blank spells, auras?
6. Sleep, alcohol, drugs, fever, head injury, family, birth, heart?`},
   {h: 'Seizure, faint or functional?', v: {f: 'af-ecg', cap: 'Do an ECG in everyone who loses consciousness. A dangerous rhythm can look like epilepsy.'}, p: `| | Faint | Epileptic seizure | Functional seizure |
| Before | Hot, sick, vision greys; standing | Aura or none | Often stress; may be none |
| Duration | Under 30 seconds | 1 to 2 minutes | Often over 2 minutes |
| Eyes | Open, rolled up | **Open** | **Closed**, resist opening |
| Movement | A few brief jerks are common | Stiff, then jerks that slow down | Side to side, stops and starts |
| Tongue | Tip, rarely | **Side** | Rarely |
| After | Clear quickly | Confused 10 to 30 minutes, aching | Varies, sometimes tearful |

No single sign is proof. **Jerking does not equal epilepsy**: most faints have some.

! **Red flags for the heart**: collapse during exercise or lying down, palpitations, family history of sudden death, abnormal ECG. Refer the same day.`, q: {q: 'A student stood in a hot hall, felt sick, went grey, fell, jerked for 5 seconds and was clear within a minute. This is', o: ['Vasovagal syncope', 'Tonic-clonic seizure', 'Functional seizure', 'Absence'], a: 'Vasovagal syncope', w: 'Trigger, warning, brief jerks and quick recovery. No EEG needed.'}},
   {h: 'Tests', v: {f: 'fcd', cap: 'A cortical malformation found with an epilepsy MRI protocol (arrows). Standard scans miss many.'}, p: `Everyone: **glucose, sodium, calcium, magnesium, kidney function, blood count, ECG**. Pregnancy test. Toxicology if the story suggests it.

- **CT** in the emergency department if: focal signs, not back to normal, head injury, fever, cancer, anticoagulants, immune suppression, or a focal seizure.
- **MRI with an epilepsy protocol** for all adults, unless a genetic generalised epilepsy is certain.
- **EEG** within days if possible.
- **Lumbar puncture** if fever, immune suppression, or not recovering.

Prolactin rarely changes management.`},
   {h: 'Will it happen again?', v: {f: 'eeg-tsharp', cap: 'Sharp waves over the left temporal lobe (arrowheads) between seizures: the risk of another seizure is high.'}, p: `After one unprovoked seizure, about **40 to 50%** have another, mostly within **two years**.

Higher risk, over 60%: **epileptiform EEG**, a **cause on MRI**, an abnormal examination, a seizure from sleep.

- Risk high, or two seizures: **offer treatment**.
- Risk low: treatment halves early recurrence but does not change the long-term chance of remission. Waiting is reasonable. Let the patient choose.`},
   {h: 'What to say before they leave', v: {f: 'os-lobes', cap: 'Show patients the picture. It helps.'}, p: `- **No driving** until cleared. Follow the local law and write down that you said it.
- Showers, not baths. No swimming alone, no heights, back burners on the stove.
- Sleep, less alcohol.
- **First aid**: time it, cushion the head, turn on the side when jerking stops, nothing in the mouth. Call an ambulance at **5 minutes**, for a second seizure without recovery, injury, water or pregnancy.
- **SUDEP**: sudden death in epilepsy is rare, about 1 in 1,000 adults a year, and higher with uncontrolled night-time convulsions. Tell people. Good control is the best protection.`}],
  k: ['The witness makes the diagnosis; ask for a video.', 'Eyes closed and long: think functional. Seconds and quick recovery: faint.', 'ECG for everyone.', 'Epileptiform EEG or a lesion on MRI: treat after one seizure.'],
  x: [{q: 'Which sign best supports an epileptic convulsion?', o: ['Bite on the side of the tongue', 'Eyes tightly closed', 'Rapid full recovery', 'Side-to-side head shaking'], a: 'Bite on the side of the tongue', w: 'Specific but not sensitive. Its absence proves nothing.'}, {q: 'First unprovoked seizure, normal examination, MRI and EEG. Best plan', o: ['Discuss; no treatment is reasonable', 'Two drugs at once', 'Surgery', 'Lifelong valproate'], a: 'Discuss; no treatment is reasonable', w: 'The risk is below the treatment threshold for most, but the choice is the patient\'s.'}, {q: 'Collapse while running, with jerking. Most urgent test', o: ['ECG', 'EEG', 'Prolactin', 'MRI'], a: 'ECG', w: 'Exertional collapse is the heart until proved otherwise.'}]},
 {t: 'Reading the EEG', m: 15, g: ['Describe a normal EEG', 'Recognise epileptiform discharges', 'Know what EEG can and cannot do'],
  s: [
   {h: 'What you are looking at', v: {f: 'eeg-awake', cap: 'Normal waking EEG. The red bracket marks a 10 per second rhythm at the back of the head.'}, p: `EEG records summed synaptic potentials of cortical neurons that lie side by side. Each line is the **difference** between two points.

- **Odd** numbers left, **even** right, **z** middle.
- F frontal, C central, P parietal, O occipital, T temporal.
- **Bipolar chain**: each electrode is compared with the next. A discharge shows as a **phase reversal**: two lines pointing at each other.

| Band | Hz | Seen in |
| Delta | Under 4 | Deep sleep; awake it is abnormal in adults |
| Theta | 4 to 8 | Drowsiness, children |
| Alpha | 8 to 13 | Awake, eyes closed, at the back |
| Beta | Over 13 | Front; more with benzodiazepines |`},
   {h: 'Read in the same order', v: {tool: {n: 'Real EEG viewer', h: 'epi.html#eeg', d: 'Compare eyes closed with eyes open and find the alpha rhythm.'}, shot: 'shot-eeg', cap: 'The EEG viewer on this site, with three real recordings.'}, p: `1. Age and state: awake, drowsy, asleep?
2. Background at the back: 8 Hz or more in an adult, equal on both sides, blocked by opening the eyes?
3. Any slowing? In one place or everywhere?
4. Any sharp events? Where?
5. Artefact: blink, muscle, movement, electrode?`, tool: {n: 'Try it: find the alpha rhythm', d: 'Open "Awake, eyes closed", then "eyes open". Which channels change?', h: 'epi.html#eeg'}},
   {h: 'Focal discharges', v: {f: 'eeg-tsharp', cap: 'Left temporal sharp waves (arrowheads).'}, p: `A **spike** lasts 20 to 70 ms, a **sharp wave** 70 to 200 ms. To be epileptiform it should be pointed, asymmetric, stand out from the background, be followed by a slow wave, disturb the background, and have a sensible field over neighbouring electrodes.

Many normal shapes look sharp. **Over-reading is the commonest cause of a false diagnosis of epilepsy.** If in doubt, call it non-specific.`},
   {h: 'Generalised discharges', v: {f: 'eeg-psw', cap: 'Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.'}, p: `| Pattern | Syndrome |
| 3 Hz spike and wave | Childhood absence epilepsy |
| 3.5 to 6 Hz polyspike and wave | Juvenile myoclonic epilepsy |
| Under 2.5 Hz spike and wave | Lennox-Gastaut syndrome |
| Hypsarrhythmia | Infantile epileptic spasms |`, q: {q: 'A teenager drops her toothbrush in the morning. EEG shows 4 Hz polyspike and wave. The syndrome is', o: ['Juvenile myoclonic epilepsy', 'Childhood absence epilepsy', 'Temporal lobe epilepsy', 'Lennox-Gastaut syndrome'], a: 'Juvenile myoclonic epilepsy', w: 'Morning jerks with fast polyspike and wave.'}},
   {h: 'A seizure evolves', v: {f: 'eeg-tseiz', cap: 'Left temporal seizure: regular theta waves begin at T3 and spread.'}, p: `The key word is **evolution**: rhythmic activity that changes in frequency, size and place over seconds. Artefact does not evolve.

After it, the background is flat or slow for a time.`},
   {h: 'Patterns outside epilepsy', v: {f: 'eeg-tri', cap: 'Triphasic waves (arrowheads) in a patient with liver and kidney failure.'}, p: `| Pattern | Think of |
| Slowing in one area | A lesion below it |
| Slowing everywhere | Encephalopathy, drugs |
| Triphasic waves | Liver or kidney failure, drugs such as cefepime |
| Lateralised periodic discharges | Acute injury: stroke, herpes encephalitis |
| Burst suppression | Deep anaesthesia, severe lack of oxygen |

**Limits.** One routine EEG shows discharges in about half of people with epilepsy; sleep and repeats raise it to 80%. About 0.5% of healthy adults have them. EEG **supports** a diagnosis. It does not exclude epilepsy.`}],
  k: ['Alpha at the back, eyes closed, 8 Hz or more.', 'Phase reversal marks the spot.', 'A seizure evolves.', 'A normal EEG does not exclude epilepsy; an over-read one creates it.'],
  x: [{q: 'A normal routine EEG after two typical focal seizures means', o: ['Epilepsy is still the diagnosis', 'It is not epilepsy', 'The patient is making it up', 'Treatment can be stopped'], a: 'Epilepsy is still the diagnosis', w: 'The diagnosis is clinical. Repeat with sleep to help classify.'}, {q: 'Fast beta activity all over in an anxious patient is probably due to', o: ['Benzodiazepines', 'Epilepsy', 'A tumour', 'Liver failure'], a: 'Benzodiazepines', w: 'A common drug effect.'}, {q: 'Large slow waves at Fp1 and Fp2 with each blink are', o: ['Eye movement artefact', 'Frontal seizures', 'Delta from a lesion', 'Triphasic waves'], a: 'Eye movement artefact', w: 'The eye is a battery: the cornea is positive.'}],
  r: [['Alcala-Zermeno et al. Seminar in Epileptology: scalp EEG patterns (open access, 43 examples)', 'https://doi.org/10.1002/epd2.70071']]},
 {t: 'Syndromes you must know', m: 11, g: ['Recognise five syndromes by age and story', 'Choose the right drug and avoid the wrong one', 'Treat infantile spasms as an emergency'],
  s: [
   {h: 'Why the syndrome matters', v: {f: 'ilae2', cap: 'Seizure type is step one. Age, EEG and MRI turn it into a syndrome.'}, p: `Seizure type, then epilepsy type, then **syndrome**. A syndrome tells you the drug, the drug to avoid, and the future.`},
   {h: 'Infantile epileptic spasms', v: {f: 'eeg-hyps', cap: 'Hypsarrhythmia: huge chaotic waves with spikes everywhere.'}, p: `Age 3 to 12 months. **Clusters** of sudden bending or stretching, often on waking, with a cry. Development stalls or falls back. Parents and doctors often call it colic or startle.

**Emergency.** EEG within a day or two. Treat with **ACTH, high-dose prednisolone or vigabatrin**; vigabatrin first if **tuberous sclerosis**. Each week of delay costs development.`, q: {q: 'A 6-month-old has runs of sudden nodding on waking and has stopped smiling. You arrange', o: ['EEG within a day or two', 'Reflux treatment', 'Review in 3 months', 'Reassurance'], a: 'EEG within a day or two', w: 'Infantile epileptic spasms until proved otherwise.'}},
   {h: 'Childhood absence and self-limited epilepsy', v: {f: 'eeg-sw3', cap: '3 per second spike and wave.'}, p: `**Childhood absence** (4 to 10 years): dozens of blank spells a day, told off for daydreaming. **Ethosuximide** first. Avoid carbamazepine, phenytoin, vigabatrin and gabapentin: they can make it worse. Most grow out of it.

**Self-limited epilepsy with centrotemporal spikes** (4 to 10 years): from sleep, one side of the face twitches, drooling, cannot speak, awake. Few seizures, stops by about 13. Often no treatment.`},
   {h: 'Juvenile myoclonic epilepsy', v: {f: 'eeg-ppr', cap: 'Flashing light at 12 per second sets off generalised discharges (red bracket).'}, p: `Age 12 to 18. **Jerks after waking**, then a convulsion after a late night or alcohol. The jerks are the diagnosis, and nobody mentions them. Ask: "Do you drop things at breakfast?"

About a third are photosensitive.

- **Valproate** works best. **Avoid it** in anyone who could become pregnant.
- **Levetiracetam** is the usual alternative; lamotrigine can help but sometimes worsens jerks.
- **Avoid carbamazepine, phenytoin and gabapentin.**
- Usually lifelong treatment.`},
   {h: 'Mesial temporal epilepsy and the severe ones', v: {f: 'hs', cap: 'A small bright hippocampus (circle).'}, p: `**Mesial temporal epilepsy with hippocampal sclerosis**: a long febrile seizure in childhood, quiet years, then auras and staring in the teens or twenties. Often resists drugs. **Surgery** frees about two thirds of seizures with loss of consciousness.

**Dravet syndrome**: long seizures with fever in the first year, SCN1A gene. **Avoid sodium channel blockers.**

**Lennox-Gastaut**: many seizure types including drops, slow spike and wave, learning disability.`, tool: {n: 'Try it: compare the syndromes', d: 'Cover the text, read only the title, and say age, EEG and drug for each.', h: 'epi.html#syn'}}],
  k: ['Spasms in an infant: EEG now.', 'Absence: ethosuximide.', 'Morning jerks: juvenile myoclonic epilepsy; avoid carbamazepine.', 'Hippocampal sclerosis: think of surgery early.'],
  x: [{q: 'Carbamazepine is likely to worsen', o: ['Juvenile myoclonic epilepsy', 'Temporal lobe epilepsy', 'Post-stroke epilepsy', 'Trigeminal neuralgia'], a: 'Juvenile myoclonic epilepsy', w: 'Sodium channel blockers can provoke jerks and absences in generalised epilepsies.'}, {q: 'First choice for childhood absence epilepsy without convulsions', o: ['Ethosuximide', 'Carbamazepine', 'Phenytoin', 'Gabapentin'], a: 'Ethosuximide', w: 'As effective as valproate, with less effect on attention.'}, {q: 'Infantile spasms with tuberous sclerosis: first drug', o: ['Vigabatrin', 'Carbamazepine', 'Ethosuximide', 'Phenytoin'], a: 'Vigabatrin', w: 'Watch for visual field loss with long use.'}]}]},

{n: 'Manage', d: 'Medicines, emergencies, surgery.', l: [
 {t: 'Choosing and using medicines', m: 14, g: ['Pick a first drug for focal and generalised epilepsy', 'Recognise the dangerous side effects', 'Advise on pregnancy, contraception and stopping'],
  s: [
   {h: 'First drug', v: {f: 'os-rec', cap: 'Most medicines act on ion channels (top) or on GABA and glutamate.'}, p: `One drug, low dose, slow increase. **About half** become seizure-free on the first drug.

| Epilepsy | First choices | Avoid |
| Focal | Lamotrigine or levetiracetam; carbamazepine, oxcarbazepine, lacosamide and zonisamide are options | |
| Generalised tonic-clonic | Valproate (only if pregnancy is not possible), otherwise levetiracetam or lamotrigine | |
| Absence | Ethosuximide | Carbamazepine, phenytoin, gabapentin |
| Myoclonic | Valproate (same rule), levetiracetam | Carbamazepine, phenytoin, gabapentin |
| Not sure which type | Levetiracetam, valproate (same rule) or lamotrigine | Narrow drugs |

UK rules now restrict starting valproate in **anyone under 55**, men included, without two specialists agreeing.`, q: {q: 'A 24-year-old woman with juvenile myoclonic epilepsy plans a family. First choice', o: ['Levetiracetam', 'Valproate', 'Carbamazepine', 'Phenytoin'], a: 'Levetiracetam', w: 'Valproate causes birth defects in about 1 in 10 and lowers IQ. Carbamazepine and phenytoin worsen jerks.'}},
   {h: 'How they work', v: {f: 'os-chan', cap: 'Many drugs hold the sodium channel in its locked state.'}, p: `| Action | Drugs |
| Sodium channel | Phenytoin, carbamazepine, oxcarbazepine, lamotrigine, lacosamide |
| GABA | Benzodiazepines, phenobarbital, vigabatrin |
| T-type calcium | Ethosuximide |
| SV2A on vesicles | Levetiracetam, brivaracetam |
| Glutamate (AMPA) | Perampanel |
| Several | Valproate, topiramate, zonisamide, cenobamate |

When you combine two, choose **different** actions.`},
   {h: 'Side effects that matter', v: {img: 'img/an/syn.webp', cap: 'The synapse, where several of these drugs act.', src: 'OpenStax Anatomy and Physiology, CC BY 4.0'}, p: `| Drug | Remember |
| Lamotrigine | **Rash, Stevens-Johnson**: start very slowly, slower still with valproate |
| Levetiracetam | Irritability, low mood, anger |
| Carbamazepine | Low sodium, rash; test **HLA-B*15:02** in Han Chinese and South-East Asian patients; many interactions |
| Valproate | Weight, tremor, hair loss, liver, pancreas, high ammonia; birth defects |
| Phenytoin | Gums, ataxia, narrow range; heart rhythm if given fast |
| Topiramate | Word-finding trouble, weight loss, kidney stones, glaucoma |

! Any rash in the first 8 weeks of lamotrigine, carbamazepine or phenytoin: stop the drug and examine the mouth and eyes the same day.`},
   {h: 'Women, contraception and pregnancy', v: {f: 'os-dien', cap: 'Hormones change seizures, and seizure drugs change hormones.'}, p: `- **Enzyme inducers** (carbamazepine, phenytoin, phenobarbital, topiramate at higher doses) make the pill **fail**. Use a coil or depot injection.
- Oestrogen pills **halve lamotrigine** levels.
- **Folic acid** before conception; doses between 0.4 and 5 mg are used, by local guidance.
- **Lowest risk drugs**: lamotrigine, levetiracetam.
- Lamotrigine and levetiracetam levels **fall in pregnancy**. Check them and raise the dose; go back down after birth.
- Do not stop drugs suddenly on a positive test. A convulsion is dangerous for both.
- Breastfeeding is encouraged.`},
   {h: 'Follow-up and stopping', v: {tool: {n: 'Review deck', h: 'study.html#review', d: 'Everything you missed is waiting there.'}, shot: 'shot-review', cap: 'Your missed questions come back on a schedule.'}, p: `If seizures continue, ask in this order: Is it epilepsy? Right type? Taking it? Dose high enough? Alcohol, sleep, other drugs?

Then change to a second single drug before you combine.

**Stopping** can be discussed after **two or more seizure-free years**. Relapse risk is about 30 to 50%, higher with juvenile myoclonic epilepsy, a lesion, or an abnormal EEG. Reduce slowly over months. Think about driving and work first.`}],
  k: ['Focal: lamotrigine or levetiracetam. Generalised: broad drugs only.', 'No valproate if pregnancy is possible.', 'Rash early on: stop and look at the mouth.', 'Inducers make the pill fail; the pill lowers lamotrigine.'],
  x: [{q: 'A woman on carbamazepine takes the combined pill. The concern is', o: ['The pill may fail', 'Carbamazepine toxicity', 'Clots from carbamazepine', 'Nothing'], a: 'The pill may fail', w: 'Enzyme induction clears the hormones faster. Offer a coil.'}, {q: 'New anger and low mood two weeks after starting a seizure drug. Most likely', o: ['Levetiracetam', 'Lamotrigine', 'Ethosuximide', 'Lacosamide'], a: 'Levetiracetam', w: 'Ask every patient about mood. Changing to another drug usually solves it.'}, {q: 'Low sodium in a 70-year-old on a seizure drug suggests', o: ['Oxcarbazepine or carbamazepine', 'Levetiracetam', 'Lamotrigine', 'Gabapentin'], a: 'Oxcarbazepine or carbamazepine', w: 'Oxcarbazepine more than carbamazepine, above all with a diuretic.'}, {q: 'Seizures return in month 6 of pregnancy on a stable lamotrigine dose. Do this', o: ['Check the level and raise the dose', 'Switch to valproate', 'Stop the drug', 'Deliver now'], a: 'Check the level and raise the dose', w: 'Clearance can more than double in pregnancy.'}],
  r: [['NICE NG217: epilepsies', 'https://www.nice.org.uk/guidance/ng217'], ['AAFP 2026: epilepsy treatment options', 'https://www.aafp.org/afp/2026/1200/epilepsy-treatment-options']]},
 {t: 'Status epilepticus and drug-resistant epilepsy', m: 13, g: ['Treat convulsive status by the clock', 'Suspect non-convulsive status', 'Refer for surgery on time'],
  s: [
   {h: 'Five minutes', v: {f: 'eeg-gtc', cap: 'A convulsion on EEG. At five minutes it is unlikely to stop alone.'}, p: `**Status epilepticus**: a convulsion lasting **5 minutes or more**, or two without recovery between them. After about **30 minutes** neurons start to die.

The longer it runs, the less benzodiazepines work, because GABA receptors move inside the cell. **Early and full dose** is the whole secret.`},
   {h: '0 to 5 minutes: stabilise', v: {f: 'os-willis', cap: 'Protect oxygen and pressure to the brain first.'}, p: `- Airway, oxygen, monitor, time the seizure.
- **Glucose now.** If low: glucose IV, with **thiamine** first in adults.
- IV line. Bloods: sodium, calcium, magnesium, drug levels, toxicology, pregnancy test.
- Ask: known epilepsy, missed drugs, fever, trauma, pregnancy?`},
   {h: '5 to 20 minutes: benzodiazepine', v: {f: 'os-rec', cap: 'Benzodiazepines strengthen the GABA channel (top).'}, p: `Choose **one**:

- **Midazolam IM** 10 mg if over 40 kg (5 mg for 13 to 40 kg). Best when there is no line.
- **Lorazepam IV** 0.1 mg/kg, maximum 4 mg; may repeat once.
- **Diazepam IV** 0.15 to 0.2 mg/kg, maximum 10 mg; may repeat once.

No line and no IM: buccal or nasal midazolam, or rectal diazepam.

! **Under-dosing is the commonest mistake.** In the ESETT trial over three quarters of first midazolam and lorazepam doses were too low. Fear of stopping the breathing is misplaced: ongoing status stops breathing more often than the drug does.`, q: {q: '80 kg man, convulsing for 7 minutes, no IV access. Give', o: ['Midazolam 10 mg IM', 'Midazolam 2 mg IM', 'Phenytoin orally', 'Wait for a line'], a: 'Midazolam 10 mg IM', w: 'Full dose, into the thigh, now.'}},
   {h: '20 to 40 minutes: second drug', v: {f: 'eeg-lpd', cap: 'Lateralised discharges after a stroke. Structural injury often drives status in adults.'}, p: `Choose **one**, as a single full dose:

| Drug | Dose | Avoid if |
| Levetiracetam | 60 mg/kg, max 4,500 mg | Reduce later doses in kidney failure |
| Fosphenytoin | 20 mg PE/kg, max 1,500 mg | Heart block, low pressure |
| Valproate | 40 mg/kg, max 3,000 mg | Pregnancy, liver or mitochondrial disease |

ESETT compared the three: each stopped about **half**. Take the one you can give fastest.

In late pregnancy or up to 6 weeks after birth, think **eclampsia**: **magnesium sulfate**.`},
   {h: 'After 40 minutes: anaesthesia', v: {f: 'eeg-gtc', cap: 'Continuous EEG guides treatment once the patient is paralysed or asleep.'}, p: `**Refractory status**: intubate and infuse **midazolam or propofol**, with **continuous EEG**. Ketamine is increasingly used early.

Look for the cause while you treat: missed drugs, stroke, infection, autoimmune encephalitis. If herpes is possible, give **aciclovir** at once.

**Non-convulsive status**: not waking 30 to 60 minutes after a convulsion, or unexplained confusion with subtle twitching of eyes or fingers. Only an **EEG** shows it.`},
   {h: 'When two drugs fail', v: {f: 'surg', cap: 'The path to epilepsy surgery in one centre: non-invasive tests, then invasive ones, then resection, disconnection or stimulation.'}, p: `**Drug-resistant epilepsy**: two suitable drugs at proper doses have failed. The chance that a third works is under **5 to 10%**. About a third of patients reach this point.

**Refer to an epilepsy centre now.** On average people wait about 20 years, and lose schooling, jobs and sometimes their lives.

- **Surgery**: best with one focus and a lesion. In hippocampal sclerosis about two thirds become free of disabling seizures.
- **Laser ablation**, less invasive.
- **Stimulation**: vagus nerve, thalamus, or a responsive device.
- **Ketogenic diet**, above all in children.
- **Cenobamate**: up to one in five free of focal seizures in trials.`}],
  k: ['Five minutes is status. Treat it.', 'Midazolam 10 mg IM or lorazepam 4 mg IV: full dose.', 'Then one of levetiracetam, fosphenytoin or valproate.', 'Not waking up after: EEG.', 'Two drugs failed: refer for surgery.'],
  x: [{q: 'Lorazepam 4 mg was given twice and the convulsion continues at 20 minutes. Next', o: ['Levetiracetam 60 mg/kg IV', 'A third dose of lorazepam', 'Oral carbamazepine', 'Observe'], a: 'Levetiracetam 60 mg/kg IV', w: 'Or fosphenytoin or valproate. Move on to the second stage.'}, {q: 'Forty minutes after a treated convulsion the patient is still unresponsive with flickering eyelids. Order', o: ['EEG', 'Naloxone', 'Lumbar MRI', 'Nothing, let her sleep'], a: 'EEG', w: 'Non-convulsive status is common after convulsive status.'}, {q: 'A woman at 34 weeks with headache, BP 170/110 and a convulsion. Give', o: ['Magnesium sulfate', 'Valproate', 'Phenytoin first', 'Diazepam only'], a: 'Magnesium sulfate', w: 'Eclampsia. Control the pressure and plan delivery.'}, {q: 'Drug-resistant epilepsy is defined after failure of', o: ['Two suitable drugs', 'One drug', 'Four drugs', 'Ten years of treatment'], a: 'Two suitable drugs', w: 'Refer then, not after trying everything.'}],
  r: [['American Epilepsy Society: status epilepticus guideline', 'https://doi.org/10.5698/1535-7597-16.1.48'], ['ESETT trial. N Engl J Med 2019', 'https://doi.org/10.1056/NEJMoa1905795']]}]}
]};
