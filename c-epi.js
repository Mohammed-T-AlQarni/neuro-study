/* Course: epilepsy. Seizure names follow the ILAE 2025 update; status epilepticus doses follow the American Epilepsy Society algorithm. */
(window.COURSES = window.COURSES || {}).epi = {n: 'Epilepsy and EEG', short: 'Epilepsy', lead: 'Fifteen lectures: how a seizure starts, how to name it, where it comes from, how to read an EEG from the first electrode to the diagnosis, and how to treat epilepsy from the first visit to status epilepticus.',
note: 'Seizure classification: ILAE 2025. Status epilepticus: American Epilepsy Society algorithm (2016) and the ESETT trial. Medicine choices agree with NICE NG217 and WHO 2023. Doses are for study; check your local protocol. EEG definitions follow the International Federation of Clinical Neurophysiology and the American Clinical Neurophysiology Society (2021). Discharges on the recordings were marked by the experts who published them; the explanations were written for this site and have not been reviewed by a neurologist.',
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

{n: 'Diagnose', d: 'The first seizure.', l: [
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
  x: [{q: 'Which sign best supports an epileptic convulsion?', o: ['Bite on the side of the tongue', 'Eyes tightly closed', 'Rapid full recovery', 'Side-to-side head shaking'], a: 'Bite on the side of the tongue', w: 'Specific but not sensitive. Its absence proves nothing.'}, {q: 'First unprovoked seizure, normal examination, MRI and EEG. Best plan', o: ['Discuss; no treatment is reasonable', 'Two drugs at once', 'Surgery', 'Lifelong valproate'], a: 'Discuss; no treatment is reasonable', w: 'The risk is below the treatment threshold for most, but the choice is the patient\'s.'}, {q: 'Collapse while running, with jerking. Most urgent test', o: ['ECG', 'EEG', 'Prolactin', 'MRI'], a: 'ECG', w: 'Exertional collapse is the heart until proved otherwise.'}]}]},

{n: 'Read the EEG', d: 'Eight lectures, from one electrode to a diagnosis. Every tracing is a real recording you can move through.', l: [
 {t: 'How an EEG works', m: 11, g: ['Say what an electrode picks up and what it misses', 'Name the 19 electrodes and the lobe under each', 'Read one bipolar chain and find a phase reversal'],
  s: [
   {h: 'What the electrode picks up', v: {f: 'os-psp', cap: 'Excitation and inhibition add up on one neuron. The EEG is the sum over many thousands of them.'}, p: `An EEG does not record single spikes of single cells. It records **synaptic potentials** of cortical pyramidal cells that lie side by side and change together.

The skull blurs and weakens everything. In patients with electrodes both inside and outside the skull, a discharge covering less than **6 cm²** of cortex was never seen on the scalp, and most that were seen covered more than **10 cm²**.

So a normal scalp EEG means "nothing large, near the surface, during these minutes". Deep places, such as the inner temporal lobe and the underside of the frontal lobe, can be silent.`, q: {q: 'A small discharge in the hippocampus is often missing on the scalp EEG because', o: ['It is deep and covers too little surface cortex', 'The hippocampus makes no electricity', 'Alpha rhythm cancels it', 'EEG records only at night'], a: 'It is deep and covers too little surface cortex', w: 'About 6 to 10 cm² of cortex must fire together before the scalp sees it.'}},
   {h: 'Where the electrodes sit', v: {el: 1, cap: 'The 19 electrodes at their standard places over a real brain, coloured by lobe. Drag to turn it.'}, p: `The **10-20 system** places electrodes at 10% and 20% steps between fixed points of the skull.

- **Letters** are places: Fp frontal pole, F frontal, C central, T temporal, P parietal, O occipital.
- **Odd** numbers left, **even** right, **z** midline.
- Small numbers are near the midline, large ones are lateral.

| Older name | Newer name |
| T3, T4 | T7, T8 |
| T5, T6 | P7, P8 |

Two traps: **F7 and F8** are called frontal but mostly see the **front of the temporal lobe**. **T5 and T6** see the back of it.`, tool: {n: 'Try it: name the lobe under each electrode', d: 'Turn the brain and check: what lies under F7, C3, P4 and O2?', h: 'anat.html#body/brain'}},
   {h: 'A line is a difference', v: {el: ['F7', 'T3', 'T5'], chain: 1, cap: 'The bipolar chain over the left temporal lobe (yellow): Fp1, F7, T3, T5, O1.', dir: [-1, .1, .15]}, p: `One line on the page is never "one electrode". It is **electrode 1 minus electrode 2**.

By convention the line goes **up when electrode 1 is more negative**. Most epileptic discharges are negative at the surface.

In the **double banana** each electrode is compared with the next, from front to back: left temporal chain, left central chain, then the same on the right, then the midline.

| Rows | Chain |
| 1 to 4 | Left temporal: Fp1-F7, F7-T3, T3-T5, T5-O1 |
| 5 to 8 | Left central: Fp1-F3, F3-C3, C3-P3, P3-O1 |
| 9 to 12 | Right central |
| 13 to 16 | Right temporal |

Some laboratories print the chains in another order, so look at the row names first.`},
   {h: 'Phase reversal', v: {eeg: 't5', cap: 'T3-T5 and T5-O1 point at each other. The electrode they share, T5, is where the discharge is biggest.'}, p: `Suppose T5 is the most negative point.

- In **T3-T5**, electrode 2 is the negative one: the line goes **down**.
- In **T5-O1**, electrode 1 is the negative one: the line goes **up**.

The two lines **point at each other**. That is a phase reversal, and it marks the **place**. It does not prove epilepsy: normal waves, eye movements and bad electrodes can reverse too.

At the **end** of a chain there is no second row, so a discharge at O1 shows [[no reversal at all::eeg:occ]].`, q: {q: 'Fp2-F8 goes down and F8-T4 goes up at the same moment. Where is the discharge biggest?', o: ['F8', 'Fp2', 'T4', 'O2'], a: 'F8', w: 'F8 is the electrode that the two rows share. [[See it on a real recording::eeg:t4]].'}},
   {h: 'The settings of the page', v: {eeg: 'closed', cap: 'Ten seconds of a normal EEG. Use − and + to change the height of the waves, and the last button to change the time window.'}, p: `| Setting | Usual value | If you change it |
| Window | 10 seconds | A long window hides spikes, a short one hides rhythm |
| Sensitivity | 7 µV per mm | Too tall or too flat looks abnormal |
| Low filter | 0.5 or 1 Hz | Higher: slow waves vanish |
| High filter | 70 Hz | Lower: muscle starts to look like brain spikes |

| Band | Hz | Seen in |
| Delta | Under 4 | [[Deep sleep::eeg:s3]]; abnormal in an awake adult |
| Theta | 4 to under 8 | Drowsiness, children |
| Alpha | 8 to 13 | [[Awake, eyes closed::eeg:closed]], at the back |
| Beta | Over 13 | Front; more with benzodiazepines |

! Read the settings before you read the brain.`}],
  k: ['EEG sees large areas of surface cortex, not deep or small ones.', 'Odd left, even right, z midline. F7 and F8 look at the front of the temporal lobe.', 'Up means electrode 1 is more negative.', 'Rows that point at each other share the electrode that matters.'],
  x: [{q: 'T6 lies over the', o: ['Right posterior temporal lobe', 'Left posterior temporal lobe', 'Right frontal lobe', 'Midline parietal lobe'], a: 'Right posterior temporal lobe', w: 'Even is right. T6 is the same place as P8.'}, {q: 'F3-C3 goes down and C3-P3 goes up together. The most negative electrode is', o: ['C3', 'F3', 'P3', 'Cz'], a: 'C3', w: 'It is the shared electrode.'}, {q: 'The technician lowers the high filter to 15 Hz. The danger is that', o: ['Muscle can look like epileptic spikes', 'Alpha disappears', 'Delta disappears', 'The sides are swapped'], a: 'Muscle can look like epileptic spikes', w: 'The filter rounds the fast muscle spikes into shapes that look like brain.'}],
  r: [['Tao et al. How much cortex makes a scalp spike. Epilepsia 2005', 'https://doi.org/10.1111/j.1528-1167.2005.11404.x'], ['Open textbook: Electroencephalography, an introductory text and atlas', 'https://www.ncbi.nlm.nih.gov/books/NBK390354/']]},

 {t: 'The normal waking EEG', m: 11, g: ['Read any EEG in the same seven steps', 'Judge the alpha rhythm: speed, side, reaction', 'Accept the normal rhythms that look odd'],
  s: [
   {h: 'The same seven steps, always', v: {eeg: 'closed'}, p: `1. **Who and what state?** Age, awake or asleep, medicines, why the test was asked for.
2. **Settings and bad electrodes.**
3. **Background at the back.** Speed, both sides, reaction to eye opening.
4. **Left against right**, chain by chain.
5. **Slowing?** In one place or everywhere? Now and then, or all the time?
6. **Sharp things.** Artefact, normal, or epileptiform? Where?
7. **Hyperventilation, flashing light, sleep.** What changed?

Only then read the question on the request form again and answer it.`},
   {h: 'The alpha rhythm', v: {eeg: 'closed', cap: 'Find the four yellow rows, all ending at the back of the head. Count the waves between two lines: about ten.'}, p: `Awake, relaxed, eyes closed: a smooth rhythm at the **back** of the head. In this healthy adult it runs at **10 per second**.

- **Speed**: 8 Hz or more in an adult. Under 8 Hz in someone who is fully awake is slow.
- **Sides**: the same speed on both. A little taller on the right is normal. Less than **half** the height on one side is not.
- **Place**: strongest at O1 and O2.

Speed grows with age: about 4 Hz in a baby of 4 months, 6 Hz at one year, 8 Hz at three years, 10 Hz by ten.`, q: {q: 'A 70-year-old, fully awake, has a posterior rhythm of 6 Hz on both sides. This is', o: ['Abnormal: a slow background', 'Normal for age', 'Epilepsy', 'Muscle artefact'], a: 'Abnormal: a slow background', w: 'Healthy ageing keeps it at 8 Hz or more. Think of encephalopathy, drugs or dementia, and first check that the patient was awake.'}},
   {h: 'Open the eyes', v: {eeg: 'open', cap: 'The same person, eyes open. The yellow rows have lost their rhythm. At 4 seconds there is a blink, and alpha flashes back while the lids are shut.'}, p: `Alpha should **disappear when the eyes open** and return when they close. This is **reactivity**, a sign of a healthy background. Switch between [[eyes closed::eeg:closed]] and [[eyes open::eeg:open]].

The front rows show a **blink**. The eye is a small battery with the positive side at the front. When the lid closes, the eye rolls up, and Fp1 and Fp2 become positive, so the line goes **down**.

A background that does **not** react to eye opening, sound or touch is a bad sign in a patient in coma.`},
   {h: 'Other normal rhythms', v: {f: 'eeg-var', cap: 'A gallery of normal patterns that look odd. Find the mu rhythm and the lambda waves on the left.'}, p: `| Rhythm | Where | How to prove it |
| **Beta** | Front | Low, fast; more with benzodiazepines |
| **Mu** | C3, C4 | Arch shape, 7 to 11 Hz; stops when the **other hand** moves, not when the eyes open |
| **Lambda** | O1, O2 | Sharp waves while the eyes scan a picture; gone in a dark room |

In children and teenagers slow waves are mixed into the alpha at the back (**posterior slow waves of youth**). They vanish with the alpha when the eyes open, so they are normal.`},
   {h: 'Hyperventilation and flashing light', v: {f: 'eeg-ppr', cap: 'Flashing light at 12 per second sets off generalised discharges (red bracket): a photoparoxysmal response.'}, p: `**Hyperventilation** for 3 minutes. In children and young adults large slow waves build up on both sides and are **normal** if they fade within about a minute. An **absence seizure** during it is the finding you hope for. Avoid it after a recent stroke or heart attack, and in sickle cell disease or moyamoya.

**Flashing light.** The back of the head may follow the flash: this is **photic driving** and normal. Discharges on both sides that spread beyond the back of the head are a **photoparoxysmal response**, typical of generalised epilepsy.`, q: {q: 'A 9-year-old hyperventilates and high slow waves appear on both sides. They stop 30 seconds after she breathes normally. This is', o: ['Normal', 'Absence epilepsy', 'Encephalopathy', 'A brain tumour'], a: 'Normal', w: 'Slowing without spikes that fades quickly is the usual response at this age.'}}],
  k: ['Same steps every time: state, settings, background, sides, slowing, sharp things, activation.', 'Alpha: at the back, 8 Hz or more, equal, gone with open eyes.', 'Mu stops with the other hand, alpha with the eyes.', 'Slow waves in hyperventilation are normal in the young.'],
  x: [{q: 'Arch-shaped 9 Hz waves at C3 do not change with eye opening but stop when he makes a right fist. This is', o: ['Mu rhythm', 'A seizure', 'Alpha rhythm', 'A bad electrode'], a: 'Mu rhythm', w: 'It is the resting rhythm of the hand area.'}, {q: 'Which finding is abnormal in an awake adult?', o: ['Delta waves over the left temporal lobe', 'Beta at the front', 'Alpha slightly taller on the right', 'Alpha gone with the eyes open'], a: 'Delta waves over the left temporal lobe', w: 'Delta in one place in an awake adult suggests a lesion below it.'}, {q: 'With each blink the Fp1 and Fp2 rows', o: ['Go down', 'Show spikes', 'Stay flat', 'Show alpha'], a: 'Go down', w: 'The front of the eye is positive, and positive at electrode 1 is down.'}],
  r: [['Gélisse et al. Traps in normal EEG variants (open access). J Neurol 2024', 'https://doi.org/10.1007/s00415-024-12440-y']]},

 {t: 'Drowsiness and sleep', m: 10, g: ['Name the stage from a page', 'Recognise spindles, K-complexes and vertex waves', 'Explain why a sleep EEG finds more'],
  s: [
   {h: 'Why you want sleep', v: {eeg: 'gsl', cap: 'A 12-year-old asleep. The smooth spindles are normal. The tall sharp complexes are not.'}, p: `Light and deep sleep (**non-REM**) make cortex and thalamus fire together, so discharges come out. Some epilepsies show themselves **only** in sleep.

Sleep also brings many sharp shapes that are **normal**. Learn those first, and you will not call them epilepsy.`},
   {h: 'Falling asleep: N1', v: {eeg: 's1', cap: 'A healthy adult in stage N1. The yellow box is a normal drowsy run of slow waves.'}, p: `- Alpha breaks up and goes. Theta takes its place.
- The eyes roll slowly.
- **Vertex waves**: sharp waves at **Cz**, equal on both sides.
- **Runs of slow waves**, as in this recording: 3 to 4 per second, no spike inside them, in a person without epilepsy. In children these runs can be tall and sudden.

Drowsiness is where most reading mistakes happen. Ask yourself: is there a **spike** in it, or only a slow wave?`, q: {q: 'A drowsy child has a sudden 2-second run of smooth 4 Hz waves on both sides, no spikes. Best reading', o: ['Normal drowsiness', 'Absence seizure', 'Status epilepticus', 'Triphasic waves'], a: 'Normal drowsiness', w: 'Slow waves without spikes while falling asleep. [[Compare with real spike and wave::eeg:g3]].'}},
   {h: 'Light sleep: N2', v: {eeg: 's2', cap: 'A spindle at 4 seconds and a K-complex at 17 seconds.'}, p: `Two marks make the stage:

- **Sleep spindle**: a smooth burst at 11 to 16 per second, at least half a second long. This one runs at 13.
- **K-complex**: one large slow wave, first up then down, on both sides, biggest at the front. A noise can trigger it.

At the back you may see **POSTS** (positive occipital sharp transients of sleep): small check marks at O1 and O2, normal and common in young adults.

A spindle missing on **one side** over the whole night points to a problem in that hemisphere or its thalamus.`},
   {h: 'Deep sleep: N3', v: {eeg: 's3', cap: 'Large delta waves, about one a second.'}, p: `Delta waves of **75 µV or more** fill at least a fifth of the page. They are slow, big and everywhere.

The state decides the meaning. This page is healthy sleep. The same page in a person sitting awake would be a severe encephalopathy. **Always write the state.**`},
   {h: 'REM', v: {eeg: 'rem', cap: 'Small fast EEG, silent chin, jumping eyes.'}, p: `The EEG is low and mixed, almost like waking. The **chin muscle is silent** and the **eyes jump**.

REM makes discharges **rarer**, and what is left is confined to a smaller area. That helps the surgeon: the discharge that survives in REM often lies closest to the source.`, q: {q: 'In which stage are epileptic discharges usually least frequent?', o: ['REM', 'N1', 'N2', 'N3'], a: 'REM', w: 'Neurons stop firing in step during REM.'}}],
  k: ['Spindles and K-complexes: N2.', 'Big delta is healthy asleep and sick awake.', 'Drowsy runs without spikes are normal.', 'Non-REM brings discharges out; REM narrows them down.'],
  x: [{q: 'A sharp wave at Cz, equal on both sides, in a drowsy adult is most likely', o: ['A vertex wave', 'A frontal seizure', 'An eye blink', 'A triphasic wave'], a: 'A vertex wave', w: 'Normal in N1 and N2.'}, {q: '13 per second, smooth, one second long, both sides, in sleep. Name it', o: ['Sleep spindle', 'K-complex', 'Polyspike', 'Beta from drugs'], a: 'Sleep spindle', w: 'It rises and falls smoothly, without a slow wave after it.'}, {q: 'Why ask for a sleep EEG after a normal waking one?', o: ['Non-REM sleep brings out discharges', 'There is no artefact in sleep', 'Alpha is easier to see', 'Seizures never happen awake'], a: 'Non-REM sleep brings out discharges', w: 'It is the simplest way to raise the yield.'}]},

 {t: 'Artefacts and normal patterns that fool people', m: 12, g: ['Recognise the four big artefacts', 'Name the benign patterns by place and state', 'Use four questions before you say "epileptiform"'],
  s: [
   {h: 'Why this lecture protects patients', v: {f: 'eeg-after', cap: 'Left: normal variants, no slow wave after them. Right: true spike and wave.'}, p: `**Over-reading is a leading cause of a false diagnosis of epilepsy.** The label costs a driving licence, a job, years of tablets. A missed discharge can be found on the next EEG. A wrong "epileptiform" follows the patient for life.

So the rule is simple: **when in doubt, it is not epileptiform.**`},
   {h: 'Muscle and movement', v: {eeg: 'mus', cap: 'Fuzz over the temporal muscles, and a huge swing in the two rows that share P3.'}, p: `**Muscle**: dense, very fast, spiky fuzz. Most over the **temples** (T3, T4) and the forehead. It starts and stops with chewing, frowning or talking.

**Movement**: big slow swings, often in rows that share **one loose electrode**.

A real seizure can hide behind muscle. Look at the rows without muscle, and at what comes just before and after it.`},
   {h: 'Heartbeat', v: {eeg: 'ecg', cap: 'Look straight up from each beat in the ECG row: small sharp waves at the same moment.'}, p: `The heart's electricity reaches the ears and neck, more in people with a short neck. It looks like small, regular, sharp waves.

**Check the ECG row.** If every "spike" sits on a heartbeat, it is the heart. Pulse waves under an electrode lying on an artery look like slow waves, also in step with the beat.

The ECG row has a second use: a pause or a fast rhythm during the attack can **be** the diagnosis.`, q: {q: 'Regular small sharp waves come every 0.8 seconds. What do you look at first?', o: ['The ECG row', 'The MRI', 'The drug chart', 'The other hemisphere'], a: 'The ECG row', w: 'If they line up with the heartbeat, they are not from the brain.'}},
   {h: 'One electrode', v: {eeg: 'pop', cap: 'A square step in Fz-Cz and Cz-Pz only: the fault is Cz.'}, p: `A real brain wave has a **field**: it is big at one electrode and smaller at its neighbours. A fault has none.

- Seen in **one electrode only**, however sharp it is: an electrode problem.
- **Square** corners, sudden vertical steps: not brain.
- Fine even ripple at **50 or 60 Hz**: mains current.

Here the two rows that share Cz move in opposite directions. That looks like a phase reversal, and it is only a bad contact.`},
   {h: 'Normal patterns that look sharp', v: {f: 'eeg-var', cap: 'Find wicket spikes (red diamonds), rhythmic midtemporal theta, positive bursts and small sharp spikes in the lower half.'}, p: `| Pattern | Where and when | Clue |
| **Wicket spikes** | Temporal, drowsy adults | Runs shaped like a row of arches; no slow wave after. The one most often over-read |
| **Rhythmic midtemporal theta** | Temporal, drowsy | Notched 5 to 7 Hz, does not evolve |
| **Small sharp spikes** | Temporal, light sleep | Under 50 µV, under 50 ms, never in runs |
| **14 and 6 Hz positive bursts** | Back of the temporal lobe, teenagers asleep | Point down, not up |
| **Breach rhythm** | Over a hole in the skull | Taller and sharper; ask about surgery |

In a series of 3,050 EEGs, sharp-looking normal waves were found in about **one in five**.`},
   {h: 'Four questions before the word', v: {f: 'eeg-after', cap: 'The slow wave after the spike is the most useful single clue.'}, p: `1. Does a **slow wave** follow it? Most true discharges have one. Most normal variants do not.
2. Does it **stand out** from the background, or is it just the tallest alpha wave?
3. Does it have a **field** over neighbouring electrodes?
4. Does it stay the **same shape in the same place**, page after page, only when drowsy? Then it is probably a variant.

A phase reversal does **not** answer any of these. It tells you where, not what.`, q: {q: 'Drowsy 45-year-old with dizziness. Left temporal arches in runs, one taller and sharper, with a phase reversal at T3 and no slow wave. You report', o: ['Wicket spikes, a normal variant', 'Temporal lobe epilepsy', 'Left temporal seizure', 'Need for carbamazepine'], a: 'Wicket spikes, a normal variant', w: 'The sharp one has the same shape as the waves in the runs.'}}],
  k: ['When in doubt, it is not epileptiform.', 'Heartbeat: check the ECG row.', 'One electrode only, no field: not brain.', 'No slow wave after it: suspect a normal variant.', 'Wicket spikes are the classic trap.'],
  x: [{q: 'Which feature best supports a true epileptic discharge?', o: ['A slow wave follows it', 'It shows a phase reversal', 'It is the tallest alpha wave', 'It appears at one electrode only'], a: 'A slow wave follows it', w: 'Normal waves and artefacts can also reverse.'}, {q: 'Dense fast fuzz at T3 and T4 that stops when the patient opens the jaw is', o: ['Muscle', 'Temporal seizure', 'Beta from drugs', 'Mains current'], a: 'Muscle', w: 'The chewing muscles lie under these electrodes.'}, {q: 'A man had a skull operation on the right. The EEG there is taller and sharper. This is called', o: ['Breach rhythm', 'Hypsarrhythmia', 'Mu rhythm', 'Triphasic waves'], a: 'Breach rhythm', w: 'Without bone the EEG is no longer damped. It is not by itself a sign of epilepsy.'}],
  r: [['Gélisse et al. Ten rules for normal variants (open access). J Neurol 2024', 'https://doi.org/10.1007/s00415-024-12440-y'], ['Normal variants in 3,050 EEGs (open access). Clin Neurophysiol Pract 2022', 'https://doi.org/10.1016/j.cnp.2022.06.001']]},

 {t: 'Focal discharges', m: 12, g: ['Apply the six criteria for an epileptic discharge', 'Place it: side, lobe, likely epilepsy', 'Read focal slowing'],
  s: [
   {h: 'Six criteria', v: {eeg: 't5', cap: 'Test this wave against the six points. A man of 25; experts marked it as a temporal discharge.'}, p: `A **spike** lasts 20 to 70 ms, a **sharp wave** 70 to 200 ms. The difference has no clinical meaning.

The international definition lists six points:

1. A **pointed** peak, in two or three phases.
2. A **different length** from the waves around it.
3. **Asymmetric**: a steep rise and a slower fall.
4. A **slow wave** after it.
5. The **background is interrupted**.
6. A **field** over several electrodes that makes sense for a source in the brain.

In a study of 100 patients whose diagnosis was proved on video, **five of six** gave a specificity above 95% and found about 81%.`, q: {q: 'Which group of features is most convincing?', o: ['Pointed, followed by a slow wave, with a field over neighbours', 'Tall, in one electrode', 'Regular, in step with the ECG', 'Round, in runs, when drowsy'], a: 'Pointed, followed by a slow wave, with a field over neighbours', w: 'These three together did as well as the longer list in a second study.'}},
   {h: 'Find the place', v: {eeg: 't4', cap: 'Fp2-F8 goes down, the two rows below go up. They share F8.'}, p: `Ask three things: **which side, which electrode, how far does it spread?**

| Biggest at | Region | Think of |
| F7, F8, T3, T4 | Front and middle temporal | Mesial temporal epilepsy |
| T5, T6 | Back of the temporal lobe | Lateral temporal epilepsy |
| C3, C4 with T3, T4 | Central and midtemporal | Self-limited epilepsy of childhood |
| F3, F4, Fz | Frontal | Frontal lobe epilepsy |
| O1, O2 | Occipital | Occipital epilepsy |

This recording is **right anterior temporal**. Compare it with a [[left posterior temporal::eeg:t5]] one.`, tool: {n: 'Try it: which lobe makes which seizure?', d: 'Match the EEG region with the signs of the seizure.', h: 'epi.html#semio'}},
   {h: 'A discharge at the end of the chain', v: {eeg: 'occ', cap: 'T5-O1 and P3-O1 move the same way. O1 is the end of both chains.'}, p: `Electrodes at the ends, **Fp1, Fp2, O1 and O2**, have no row behind them. A discharge there shows **no phase reversal**, only big deflections in every row that ends there.

If you look only for reversals, you will miss all occipital epilepsy. When unsure, ask for another **montage**: each electrode against an average or against the ear.`, q: {q: 'T6-O2 and P4-O2 both show a large downward spike and wave, the rest is quiet. The discharge is at', o: ['O2', 'T6', 'P4', 'Fp2'], a: 'O2', w: 'O2 is electrode 2 in both rows. If it is the most negative, both rows go down.'}},
   {h: 'With a perfect background', v: {eeg: 'alt', cap: 'Eleven per second alpha, and one left temporal sharp wave.'}, p: `The background here is beautiful. One wave in twelve seconds is not.

So read **every page**. In a 20-minute recording there may be three of these. Computers help to find them, and they also flag many blinks and heartbeats, so a person still decides.

Now a harder one: [[artefact first, then the real discharge::eeg:mix]]. Press **Marks** to hide and show the answer.`},
   {h: 'Slow in one place', v: {f: 'eeg-lpd', cap: 'Lateralised periodic discharges on the right after a stroke: sharp waves that return about once a second.'}, p: `Not every focal finding is a spike.

| Finding | Meaning |
| **Theta or delta in one area** | The cortex or white matter below is not working: tumour, stroke, bleeding, or the hour after a seizure |
| **Rhythmic delta over one temporal lobe** | Nearly as strong a pointer to temporal lobe epilepsy as spikes |
| **Lateralised periodic discharges** | Acute injury: stroke, herpes encephalitis, tumour. High risk of seizures |

Slow in one place that is **always** there: image the brain.

! Fever, confusion and periodic discharges over one temporal lobe: give **aciclovir** and then do the tests.`}],
  k: ['Six criteria; five are enough.', 'F8 and T4: right temporal. O1 and O2: no reversal.', 'A normal background does not exclude a discharge.', 'Constant focal slowing means a lesion until imaging says no.'],
  x: [{q: 'Spikes at C3 and T3, much more in sleep, in a well 7-year-old whose mouth twitches at night suggest', o: ['Self-limited epilepsy with centrotemporal spikes', 'Mesial temporal sclerosis', 'Lennox-Gastaut syndrome', 'Occipital epilepsy'], a: 'Self-limited epilepsy with centrotemporal spikes', w: 'The commonest focal epilepsy of childhood, with an excellent outlook.'}, {q: 'Continuous delta over the right frontal area in an awake man with new headaches. Next step', o: ['MRI', 'Lamotrigine', 'Repeat EEG in a year', 'Nothing'], a: 'MRI', w: 'Constant focal slowing points to a structural lesion.'}, {q: 'F7-T3 goes down and T3-T5 goes up with a slow wave after. Location', o: ['T3, left temporal', 'F7, left frontal', 'T4, right temporal', 'O1, left occipital'], a: 'T3, left temporal', w: 'The shared electrode.'}],
  r: [['Kural et al. Criteria for epileptic discharges, a validation study. Neurology 2020', 'https://doi.org/10.1212/WNL.0000000000009439'], ['Kural et al. The shorter set of criteria. Clin Neurophysiol 2020', 'https://doi.org/10.1016/j.clinph.2020.06.026']]},

 {t: 'Generalised discharges', m: 11, g: ['Recognise spike and wave and count its rate', 'Link the rate to a syndrome', 'Avoid calling fragments focal'],
  s: [
   {h: 'Three per second', v: {eeg: 'g3', cap: 'A burst on both sides at once. Count the spikes between two lines.'}, p: `A spike, then a slow wave, again and again, on **both sides from the first moment**, biggest at the front. It starts and stops like a switch, on a **normal background**.

Count: this burst runs at a little over **3 per second**.

The rhythm comes from a loop between **thalamus and cortex**. A burst longer than a few seconds usually comes with a blank stare. So in the laboratory, say a word to the child during the burst and ask for it afterwards.`, q: {q: 'A burst has 9 spikes in 3 seconds, on both sides, biggest at the front, in a 7-year-old who stares. Diagnosis', o: ['Childhood absence epilepsy', 'Temporal lobe epilepsy', 'Lennox-Gastaut syndrome', 'Normal sleep'], a: 'Childhood absence epilepsy', w: 'Three per second with a stare. First drug: ethosuximide.'}},
   {h: 'The rate names the syndrome', v: {eeg: 'gslow', cap: 'A 5-year-old boy. Under two per second, without a pause. Note the scale: 500 µV.'}, p: `| Rate | Pattern | Think of |
| 3 Hz | Spike and wave | Childhood absence epilepsy |
| 3.5 to 6 Hz | [[Polyspike and wave::fig:eeg-psw~Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.]] | Juvenile myoclonic epilepsy |
| Under 2.5 Hz | Slow spike and wave | Lennox-Gastaut syndrome and other severe epilepsies |
| No order at all | [[Hypsarrhythmia::fig:eeg-hyps~Hypsarrhythmia: huge chaotic waves with spikes everywhere.]] | Infantile epileptic spasms |

The **background** is the second clue. Normal in absence and juvenile myoclonic epilepsy. **Slow** in the severe ones.

The rate alone is not the diagnosis: you need age, seizure types and development as well.`},
   {h: 'Fragments', v: {eeg: 'gfr', cap: 'Two single discharges, both sides at the same moment.'}, p: `Long bursts are lucky finds. Many EEGs show only **one or two complexes**, or a piece of one that is larger on one side.

**Do not call a fragment focal.** Look through the whole recording: if the larger side keeps changing, and somewhere there is a clear burst on both sides, it is generalised.

It matters for treatment: **carbamazepine and phenytoin** can make absences and jerks worse.`},
   {h: 'How to bring them out', v: {eeg: 'gsl', cap: 'Discharges in sleep, between normal spindles.'}, p: `- **Hyperventilation** for 3 minutes: brings on an absence in most children with untreated absence epilepsy. If a child overbreathes well and nothing happens, doubt the diagnosis.
- **Flashing light**: useful in juvenile myoclonic epilepsy.
- **Sleep and waking up**: discharges crowd in the minutes after waking.

! Before flashing light, ask the patient to agree and tell them that it can bring on a seizure.`, q: {q: 'A 16-year-old drops things in the morning. Her routine EEG is normal. Best next test', o: ['EEG after sleep deprivation, with waking and flashing light', 'Start carbamazepine as a test', 'Repeat the same EEG', 'Lumbar puncture'], a: 'EEG after sleep deprivation, with waking and flashing light', w: 'Jerks and discharges gather after waking.'}}],
  k: ['Both sides at once, front biggest, normal background: generalised.', '3 Hz absence, faster polyspikes JME, under 2.5 Hz severe.', 'Fragments that change sides are still generalised.', 'Hyperventilation for absence, light and waking for JME.'],
  x: [{q: 'Spike and wave at 1.5 to 2 per second, slow background, several seizure types and drop attacks. Think of', o: ['Lennox-Gastaut syndrome', 'Childhood absence epilepsy', 'Juvenile myoclonic epilepsy', 'Mesial temporal epilepsy'], a: 'Lennox-Gastaut syndrome', w: 'The slow rate and the slow background go together.'}, {q: 'Single discharges, once larger on the left, once on the right, once equal. The epilepsy is probably', o: ['Generalised', 'Left frontal', 'Right frontal', 'Not epilepsy'], a: 'Generalised', w: 'A focus does not change sides from page to page.'}, {q: 'Which drug should you avoid with this EEG pattern of generalised polyspike and wave?', o: ['Carbamazepine', 'Levetiracetam', 'Valproate in a man of 60', 'Lamotrigine with care'], a: 'Carbamazepine', w: 'It can worsen myoclonic jerks and absences.'}],
  r: [['Alcala-Zermeno et al. Scalp EEG patterns, 43 examples (open access). Epileptic Disord 2025', 'https://doi.org/10.1002/epd2.70071']]},

 {t: 'Seizures, status and encephalopathy', m: 13, g: ['Recognise a seizure by its evolution', 'Apply the numbers for status', 'Read the EEG of a confused or comatose patient'],
  s: [
   {h: 'Evolution', v: {eeg: 'szl', cap: 'Woman of 34, left temporal lobe epilepsy. Start at the dashed line and move forward. Watch rows 2 and 3.'}, p: `A discharge is a moment. A **seizure** is a rhythm that **changes**: in speed, in size and in place.

Measured in this recording, in row T3-T5:

| Time after the start | What you see |
| 0 to 10 s | Almost nothing but blinks |
| 10 to 15 s | A new rhythm near 5 per second |
| 15 to 25 s | Slower, 3 per second, three times taller |
| About 45 s | It fades |

**Faster and small, then slower and tall**: this is the usual course. Artefact and normal variants repeat without changing.`, q: {q: 'Which description is a seizure?', o: ['7 Hz waves at T4 that slow to 3 Hz, grow and spread over 40 seconds', '6 Hz notched waves at T4, unchanged for 10 seconds, drowsy', 'One sharp wave with a slow wave', 'Fuzz at T3 while chewing'], a: '7 Hz waves at T4 that slow to 3 Hz, grow and spread over 40 seconds', w: 'It evolves in speed, size and place.'}},
   {h: 'The other side', v: {eeg: 'szr', cap: 'Man of 55, right temporal lobe epilepsy. The rhythm builds in Fp2-F8 and F8-T4 and spreads late.'}, p: `Same logic, right side. The early fuzz is muscle. The rhythm grows for half a minute before it becomes obvious.

Where it **starts** matters more than where it is biggest. Go back page by page from the clear part to the **first** change.

! The scalp can miss a seizure. In one study only **about one in five** seizures with full awareness showed on the scalp EEG. A normal EEG during a strange feeling does not prove that it was not epilepsy.`},
   {h: 'Convulsions and look-alikes', v: {f: 'eeg-gtc', cap: 'A convulsion: fast activity, then muscle hides everything, then the rhythmic jerks of the clonic phase.'}, p: `**Tonic-clonic seizure**: rhythm, then muscle, then bursts with pauses that get longer, then a **flat, slow** page. The flat page afterwards is good evidence when the seizure itself is hidden by muscle.

**Functional seizure**: the patient shakes and does not respond, and between the movement artefact you see **normal alpha**. Alpha means an awake brain with closed eyes. No slowing afterwards.

**Faint**: the EEG slows, then goes flat, then slows and recovers, while the ECG shows the pause.`, q: {q: 'A patient lies unresponsive with eyes closed and shaking arms for 4 minutes. Between movements the EEG shows 10 Hz alpha. This is', o: ['A functional seizure', 'A tonic-clonic seizure', 'Status epilepticus', 'A faint'], a: 'A functional seizure', w: 'Alpha during unresponsiveness is not compatible with a convulsion. Treat it with respect: the attacks are real and not on purpose.'}},
   {h: 'The numbers for status', v: {f: 'eeg-fseiz', cap: 'A long focal seizure on EEG, shown compressed: start above, end below.'}, p: `In the intensive care unit most seizures have **no visible movement**. The rules of the American Clinical Neurophysiology Society (2021), built on the Salzburg criteria:

| Name | Rule |
| **Electrographic seizure** | Discharges faster than **2.5 per second for 10 seconds or more**, or any pattern that clearly **evolves** for 10 seconds or more |
| **Electrographic status** | Seizure for **10 minutes without a break**, or **20% of any hour** (12 minutes) |

Slower patterns count if there is subtle twitching in step with them, or if both EEG **and** patient improve after an IV seizure drug.

**Ask for an urgent EEG** when someone does not wake up after a convulsion, or is confused without a cause.`, q: {q: 'Coma in the ICU. Discharges at 3 per second run for 15 minutes. No movement. This is', o: ['Electrographic status epilepticus', 'Normal sleep', 'An artefact', 'One discharge'], a: 'Electrographic status epilepticus', w: 'Over 2.5 per second for more than 10 minutes.'}},
   {h: 'Slow everywhere', v: {f: 'eeg-tri', cap: 'Triphasic waves (arrowheads) in a patient with liver and kidney failure.'}, p: `The EEG grades how deeply the brain is affected, not why.

| Page | Meaning |
| Alpha slows to theta | Mild encephalopathy |
| Theta and delta | Moderate |
| Triphasic waves | Often liver or kidney failure, or cefepime |
| Delta, no reaction to touch or sound | Severe |
| **Burst suppression** | Deep anaesthesia or severe lack of oxygen |
| No activity above 2 µV | Test for brain death, only with strict rules and without sedatives |

Before you predict anything, ask about **sedatives, temperature and time since the arrest**. They can all copy a dying brain.`}],
  k: ['Evolution makes a seizure: speed, size, place.', '2.5 per second for 10 seconds: seizure. 10 minutes or 20% of an hour: status.', 'Alpha during unresponsive shaking: functional.', 'Slow everywhere is encephalopathy; look for the cause.'],
  x: [{q: 'A man on cefepime with kidney failure becomes confused. EEG: triphasic waves. First step', o: ['Stop or replace cefepime', 'Start carbamazepine', 'Brain surgery', 'Wait a week'], a: 'Stop or replace cefepime', w: 'Cefepime collects in kidney failure and can cause encephalopathy and non-convulsive status.'}, {q: 'How long must a continuous electrographic seizure last to be called status?', o: ['10 minutes', '1 minute', '60 minutes', '24 hours'], a: '10 minutes', w: 'For a convulsion you treat at 5 minutes.'}, {q: 'The EEG during a brief rising feeling in the stomach, fully aware, is normal. This', o: ['Does not exclude a focal seizure', 'Proves anxiety', 'Proves a faint', 'Excludes epilepsy'], a: 'Does not exclude a focal seizure', w: 'Small deep seizures often do not reach the scalp.'}],
  r: [['ACNS critical care EEG terminology 2021 (open access)', 'https://doi.org/10.1097/WNP.0000000000000806'], ['Devinsky et al. EEG in seizures with awareness. Neurology 1988', 'https://doi.org/10.1212/wnl.38.9.1347']]},

 {t: 'From the EEG to the diagnosis', m: 15, g: ['Use the real numbers for sensitivity and specificity', 'Order the right EEG', 'Report five real recordings'],
  s: [
   {h: 'What the EEG can and cannot say', v: {eeg: 'alt', cap: 'After a first unprovoked seizure, one wave like this can change the diagnosis.'}, p: `**Epilepsy is a clinical diagnosis.** The story comes first. The EEG then does three jobs: it **supports** the diagnosis, names the **type**, and estimates the **risk** of another seizure.

One routine EEG after a first unprovoked seizure, 15 studies together, people followed for at least a year:

| | Adults | Children |
| Had another seizure: EEG showed discharges in | 17% | 58% |
| Had no other seizure: EEG was clear in | 95% | 70% |

So a normal EEG **excludes nothing**, above all in adults. A discharge in an adult lifts the chance of another seizure to about **77%**, over the 60% that the definition of epilepsy asks for. **Epilepsy can then be diagnosed after one seizure.**`, q: {q: 'A 25-year-old had one unprovoked convulsion. The EEG shows clear generalised spike and wave. You can say', o: ['This is epilepsy; discuss treatment now', 'Wait for the second seizure', 'EEG is irrelevant', 'It was a faint'], a: 'This is epilepsy; discuss treatment now', w: 'The risk of another is over 60%, which meets the definition.'}},
   {h: 'Never without a story', v: {f: 'eeg-after', cap: 'Know what is normal before you call something abnormal.'}, p: `Among 13,658 healthy young men examined for pilot training, **0.5%** had clear epileptic discharges. Very few of those who were followed ever had a seizure. In healthy children discharges are several times more common.

Therefore:

- **No seizure story, no EEG.** Headache, faints, dizziness and "to be sure" are poor reasons.
- A discharge in a person who faints is still a person who faints.
- **Treat the patient, not the EEG.** Exceptions belong to specialists, such as infantile spasms and status.`},
   {h: 'Which EEG to ask for', v: {eeg: 's2', cap: 'Sleep on the recording is worth more than another hour awake.'}, p: `| Test | When |
| **Routine**, 20 to 40 min, with hyperventilation and flashing light | First test. Within **24 hours** of the seizure if you can: discharges in 51%, against 34% later |
| **Sleep or sleep-deprived** | Routine was normal and the story is good |
| **Ambulatory**, 1 to 3 days | Attacks every few days |
| **Video EEG** in hospital | Doubt about the diagnosis, or before surgery. The gold standard |
| **Continuous EEG** in the ICU | Not waking up, unexplained coma |

Write on the form: age, story, **when the last seizure was**, medicines, and your question. "Seizure?" gets a poor answer.`},
   {h: 'How to write the report', v: {eeg: 't4', cap: 'Practice: describe this recording in the four lines, then compare with the text.'}, p: `1. **State and quality.** "Awake and drowsy. Good quality."
2. **Background.** "Posterior rhythm 9 Hz, symmetrical, reactive."
3. **Findings.** What, where, how often, in which state. "Sharp waves with after-going slow waves, right anterior temporal, maximum F8, rare, in drowsiness."
4. **Meaning, in plain words.** "Abnormal. Shows a tendency to focal seizures from the right temporal region. No seizure recorded."

Never write "epilepsy" as an EEG finding. If you are unsure of a wave, describe it and call it **not specific**.`},
   {h: 'Case 1', v: {eeg: 'g3', marks: false, cap: 'Man of 25. Blank spells since school, and one convulsion after a night without sleep. Read it before you answer.'}, p: `The next five recordings are real; the short stories are written for practice.

Go through the seven steps. Look at both sides, count the rate, look at the background before and after.`, q: {q: 'Your reading', o: ['Generalised spike and wave, about 3 per second', 'Left temporal seizure', 'Normal drowsiness', 'Muscle artefact'], a: 'Generalised spike and wave, about 3 per second', w: 'Both sides at once, front biggest, sudden start and stop. A generalised epilepsy fits. Avoid carbamazepine and phenytoin. [[See it with the marks::eeg:g3]].'}},
   {h: 'Case 2', v: {eeg: 'ecg', marks: false, cap: 'A 12-year-old sent because "sharp waves were seen everywhere".'}, p: `Look at how regular they are. Then look at the last row.`, q: {q: 'Your reading', o: ['ECG artefact', 'Generalised spikes', 'Periodic discharges', 'Triphasic waves'], a: 'ECG artefact', w: 'Each one sits on a heartbeat. [[See it with the marks::eeg:ecg]]. The same child also has true discharges in other parts of the recording: an artefact does not clear the patient, and a patient does not make an artefact real.'}},
   {h: 'Case 3', v: {eeg: 'szl', t: 27, win: 20, marks: false, cap: 'Woman of 34. A rising feeling in the stomach, then she stares and does not answer.'}, p: `Compare left and right. Follow the rows forward in time with ▶.`, q: {q: 'Your reading', o: ['Seizure from the left temporal lobe', 'Seizure from the right temporal lobe', 'Blinks only', 'Generalised absence'], a: 'Seizure from the left temporal lobe', w: 'A rhythm in the left temporal rows that slows and grows. The rising stomach feeling fits the inner temporal lobe. Next: MRI with thin slices through the hippocampus. [[See it from the start::eeg:szl/12/20]].'}},
   {h: 'Case 4', v: {eeg: 's1', marks: false, cap: 'Healthy volunteer. A student reads "generalised slow spike and wave".'}, p: `Is there a spike? What is the state? What are the eyes doing?`, q: {q: 'Your answer to the student', o: ['A normal run of slow waves in drowsiness', 'Correct, start treatment', 'A focal seizure', 'Burst suppression'], a: 'A normal run of slow waves in drowsiness', w: 'No spikes, stage N1, no story of seizures. This is how false diagnoses start. [[See it with the marks::eeg:s1]].'}},
   {h: 'Case 5', v: {eeg: 'mix', marks: false, cap: 'Man of 23 with seizures from sleep. Something happens twice in these eight seconds.'}, p: `Decide for each of the two events: brain or not?`, q: {q: 'Your reading', o: ['First movement, then a real spike and wave over the front', 'Both are artefact', 'Both are epileptic', 'First epileptic, then artefact'], a: 'First movement, then a real spike and wave over the front', w: 'The first has muscle fuzz and a blink. The second is clean, with a slow wave after each spike and a field over both frontal lobes. [[See it with the marks::eeg:mix]].'}, tool: {n: 'Keep going: test yourself on 19 recordings', d: 'Press "Test me" and read each one before you choose.', h: 'epi.html#eeg'}}],
  k: ['Story first. The EEG supports, it does not decide.', 'In adults a normal EEG excludes nothing; a true discharge after one seizure means epilepsy.', 'Ask early, ask for sleep, write a real question.', 'Report state, background, findings, meaning.', 'If unsure: not specific.'],
  x: [{q: 'After a first seizure the EEG in an adult is normal. The best sentence is', o: ['"This does not exclude epilepsy; let us repeat it with sleep"', '"You do not have epilepsy"', '"It was a panic attack"', '"You can drive tomorrow"'], a: '"This does not exclude epilepsy; let us repeat it with sleep"', w: 'One routine EEG finds only about one in six adults who will have another seizure.'}, {q: 'Best test for attacks of unclear nature that come three times a week', o: ['Video EEG', 'Routine EEG', 'CT of the head', 'Trial of phenytoin'], a: 'Video EEG', w: 'Record the attack itself, with the picture.'}, {q: 'A healthy 20-year-old with migraine had an EEG "to be safe". It shows one generalised spike and wave. He has never had a seizure. You', o: ['Do not treat; explain and check the story for seizures', 'Start valproate', 'Ban driving for life', 'Diagnose epilepsy'], a: 'Do not treat; explain and check the story for seizures', w: 'About 1 in 200 healthy young men have such discharges.'}, {q: 'Which report line is wrong?', o: ['"Findings: epilepsy"', '"Awake and drowsy"', '"Posterior rhythm 9 Hz, reactive"', '"Sharp waves, maximum F8"'], a: '"Findings: epilepsy"', w: 'Epilepsy is a diagnosis about a person, not a wave.'}],
  r: [['Bouma et al. Accuracy of routine EEG after a first seizure. Eur J Neurol 2016', 'https://doi.org/10.1111/ene.12739'], ['IFCN and ILAE report on EEG after a first seizure (open access). 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12464601/'], ['King et al. First seizures: EEG within 24 hours. Lancet 1998', 'https://doi.org/10.1016/S0140-6736(98)03543-0'], ['Gregory et al. EEG in 13,658 healthy young men. 1993', 'https://doi.org/10.1016/0013-4694(93)90069-8']]}]},

{n: 'Name the syndrome', d: 'Age, seizure type and EEG together.', l: [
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
