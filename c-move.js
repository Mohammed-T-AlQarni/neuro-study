/* Course: movement disorders. MDS criteria for PD (2015), MSA (2022), PSP (2017); NICE NG71; German guideline 2024; AASLD and EASL for Wilson disease. */
(window.COURSES = window.COURSES || {}).move = {n: 'Movement disorders', short: 'Movement', lead: 'Six lectures: put a name on the movement, recognise Parkinson disease and what imitates it, treat it safely, and act fast in the drug emergencies.',
note: 'Follows the criteria of the Movement Disorder Society, NICE NG71, the German Parkinson guideline of 2024 and the AASLD and EASL guidance on Wilson disease. Drug choice and availability differ by country, so check local guidance. No Saudi Parkinson guideline was found.',
units: [
{n: 'Understand', d: 'Look first, name second.', l: [
 {t: 'Too little or too much: naming the movement', m: 11, g: ['Sort any movement disorder into too little or too much', 'Tell tremor, chorea, dystonia, myoclonus and tics apart', 'Know which new movements need action today'],
  s: [
   {h: 'Two families', v: {g: 'deep'}, p: `Before you think of a disease, answer one question: is there **too little** movement or **too much**?

- **Too little (hypokinetic)**: movements are slow and small. This is **parkinsonism**.
- **Too much (hyperkinetic)**: extra movements that the person did not intend. Tremor, chorea, dystonia, myoclonus, tics.
- **Badly aimed**: strength is normal but the target is missed. This is **ataxia**, and the problem is usually in the [[cerebellum::anat.html#body/cereb/cb:L:Crus I]].

Many of these come from the [[basal ganglia::course.html#anat/8]]. In short: they hold the thalamus down and release only the movement you want. Too much hold gives slowness. Too little hold lets unwanted movements out.

Weakness is something else. In a pure movement disorder, power is normal when you give the person time.`, q: {q: 'A woman is slow to button her coat. Her finger taps shrink, but her power is full. This is', o: ['Bradykinesia', 'Weakness', 'Ataxia', 'Apathy'], a: 'Bradykinesia', w: 'Movement is slow and becomes smaller with repetition, while strength is kept.'}},
   {h: 'Name the extra movement', v: {f: 'mv-emg', cap: 'Muscle recordings from three young patients. 1: regular bursts, tremor. 2: brief irregular bursts, myoclonus. 3: long bursts over many muscles, dystonia.'}, p: `Ask first: **is it rhythmic?** If it is, it is almost always a tremor.

| Movement | What you see | Clue |
| **Tremor** | Rhythmic, to and fro | Same beat again and again |
| **Chorea** | Irregular, flows from part to part | Looks like fidgeting |
| **Ballism** | Large flinging of a limb | Often one side |
| **Dystonia** | Twisted or fixed posture | Same pattern each time |
| **Myoclonus** | Shock-like jerk | Shortest of all |
| **Tic** | Quick, looks like a normal gesture | Urge before, relief after |

**Tics** can be held back for a while, at a cost. **Chorea** cannot. **Dystonia** may ease with a light touch, the sensory trick.

**Asterixis** is the opposite of a jerk: the muscle switches off for a moment and the hand drops. Think of liver, kidney, carbon dioxide and drugs.`, tool: {n: 'Try it: name the movement', d: 'Ten short stories. Describe what is seen before you choose a cause.', h: 'lab.html#move/cases'}},
   {h: 'Five things to watch', v: {lab: 'move/tremor/pdrest', cap: 'Real recording: a man with Parkinson disease, hands at rest. Only the right wrist shakes, about four times a second.'}, p: `Watch for a full minute before you touch the patient. A short phone video from the family is worth more than a long description.

1. **When?** At rest, holding a posture, moving, or only in one task.
2. **Where?** One side, both sides, face, neck, legs.
3. **Rhythm?** Regular or not.
4. **Can they stop it?** Ask them to try.
5. **What changes it?** Counting backwards brings out rest tremor. A touch may ease dystonia. Sleep stops most of them.

! Three quick tests: hands in the lap while the patient counts backwards; arms out, then finger to nose; finger taps for ten seconds, each side alone.`, q: {q: 'A boy blinks and sniffs in bursts. He can stop for a minute, then it gets worse. He feels an urge first. This is', o: ['A tic', 'Chorea', 'Myoclonus', 'A focal seizure'], a: 'A tic', w: 'An urge before it, and control for a short time, are typical of tics.'}},
   {h: 'One side, sudden: think of the vessel and the sugar', v: {f: 'mv-hemi', cap: 'CT: a small bleed in the left thalamus (arrow). A woman of 78 had sudden flinging and dancing movements of the right limbs.'}, p: `Movements on one side come from the **opposite** side of the brain. The classic place for ballism is the [[subthalamic nucleus::anat.html#stem/2/STh~STh]], but lesions in the thalamus, caudate or putamen can do the same. [[This right-sided lesion::fig:mv-toxo~FLAIR MRI: toxoplasma in the right thalamus of a man with HIV. The movements were on his left.]] caused movements on the left.

Sudden hemichorea or hemiballism:

- **Check glucose at once.** Very high glucose can make the [[striatum dense on CT::lab.html#move/pics/dct]], which is easily misread as a bleed.
- **Scan today.** Stroke is a common cause.
- In a patient with HIV or weak immunity, look for infection such as toxoplasma.`, q: {q: 'Sudden flinging of the left arm in a man of 70. Which two steps come first?', o: ['Glucose and brain imaging', 'EEG and lumbar puncture', 'Genetic test and eye clinic', 'Thyroid tests and nerve studies'], a: 'Glucose and brain imaging', w: 'High glucose and stroke are the causes you must not miss, and both need action now.'}},
   {h: 'Drugs first, always', v: {f: 'mv-oculo', cap: 'Eyes fixed upwards in an awake man of 21 taking aripiprazole: an oculogyric crisis.'}, p: `Before any test, read the drug list, including tablets that were stopped and medicines bought without a prescription.

| Drug | Can cause |
| Antipsychotics, metoclopramide | Parkinsonism, acute dystonia, tardive dyskinesia |
| Valproate, lithium, salbutamol | Tremor |
| Levodopa | Chorea-like dyskinesia |
| Serotonin drugs | Tremor, clonus, myoclonus |

**Act today**: fever with rigidity, stridor with dystonia, sudden one-sided movements, or a person with Parkinson disease who has missed doses. The last lecture covers [[the drug emergencies::course.html#move/6]].`}],
  k: ['First question: too little, too much, or badly aimed?', 'Rhythmic means tremor. Shock-like means myoclonus. Flowing means chorea. Twisted means dystonia.', 'Sudden one-sided movements: glucose and a scan today.', 'Read the drug list before you order tests.'],
  x: [{q: 'A woman of 70 has taken metoclopramide for a year. Both arms are slow and stiff. What do you do first?', o: ['Review the metoclopramide with a plan to stop it', 'Start levodopa and keep all the other drugs', 'Order a genetic test for Huntington disease', 'Give haloperidol for the slow movements'], a: 'Review the metoclopramide with a plan to stop it', w: 'It blocks dopamine and is a common cause of parkinsonism. Haloperidol does the same.'}, {q: 'The hands of a man with cirrhosis drop for a moment when he holds them out. This is', o: ['Asterixis', 'Chorea', 'Rest tremor', 'Dystonia'], a: 'Asterixis', w: 'A brief loss of muscle tone, also called negative myoclonus.'}, {q: 'A teacher\'s neck turns to the left all day. It eases when she touches her chin. This is', o: ['Dystonia', 'Myoclonus', 'A tic', 'Chorea'], a: 'Dystonia', w: 'A sustained posture with a sensory trick.'}],
  r: [['Bhatia et al. Consensus statement on the classification of tremors. Mov Disord 2018', 'https://doi.org/10.1002/mds.27121'], ['Albanese et al. Definition and classification of dystonia. Mov Disord 2025', 'https://doi.org/10.1002/mds.30220'], ['van der Veen et al. Myoclonus and other jerky movement disorders. Clin Neurophysiol Pract 2022', 'https://doi.org/10.1016/j.cnp.2022.09.003'], ['Differential diagnosis of chorea: German guideline. Neurol Res Pract 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10666412/']]}]},

{n: 'Parkinson disease', d: 'Recognise it, then treat it safely.', l: [
 {t: 'Parkinson disease: signs and diagnosis', m: 12, g: ['Examine for bradykinesia, rigidity and rest tremor', 'Use the 2015 criteria', 'Know when a scan helps and when it does not'],
  s: [
   {h: 'What is lost', v: {f: 'mv-sn', cap: 'Brainstem slices. D and F: Lewy body disease, the dark cells have faded. E and G: healthy. The patient had dementia with Lewy bodies; Parkinson disease loses the same cells.'}, p: `Dark cells in the [[substantia nigra::anat.html#stem/5/SNC~SNC]] make **dopamine** and send it to the [[putamen::anat.html#body/deep/dp:putamen_L]]. In Parkinson disease they slowly die. Many cells that remain hold [[Lewy bodies::fig:mv-lewy~Pink round Lewy bodies inside pigmented cells of the substantia nigra (A).]], clumps of the protein alpha-synuclein.

The disease does not stay in the midbrain. It also reaches the smell pathway, the gut, the autonomic nerves and the sleep centres. This explains symptoms that come **years before** the tremor:

- Loss of smell
- Constipation
- Acting out dreams (**REM sleep behaviour disorder**)
- Depression or anxiety`, q: {q: 'Which early symptom fits Lewy body disease outside the dopamine system?', o: ['Loss of smell', 'Loss of hearing', 'Double vision', 'Numb feet'], a: 'Loss of smell', w: 'It often comes years before the movement signs and counts as support for the diagnosis.'}},
   {h: 'The three signs', v: {lab: 'move/tremor/pd2rest', cap: 'Real recording: a man with Parkinson disease at rest. The left wrist beats almost five times a second and the size grows and shrinks. The right shows no clear tremor.'}, p: `**Bradykinesia is required.** It is slowness **plus** movements that shrink or stop as they repeat. Test finger taps, opening the hand and foot taps, each side for ten seconds.

**Rigidity**: the arm resists evenly in all directions and at all speeds. Ask the patient to open and close the other hand; this brings it out. Spasticity is different: it depends on speed and gives way.

**Rest tremor**: 4 to 6 per second, often thumb against fingers. It fades [[when the arms go out::lab.html#move/tremor/pdhold]].

It almost always **starts on one side** and that side stays worse. Look also for a still face, a soft voice, [[small writing::fig:mv-micro~Pen recording: in the lower line the letters shrink as the person writes.]], an arm that does not swing, and small steps.

! No tremor does not exclude it. In patients confirmed after death, only about two thirds had had a rest tremor. [[This woman::lab.html#move/tremor/pdnone]] has Parkinson disease and still hands.`, tool: {n: 'Try it: when does the tremor appear?', d: 'Compare the same person at rest and with arms out, on the same scale.', h: 'lab.html#move/tremor/pdrest'}},
   {h: 'The 2015 criteria', v: {bs: [5, ['SNC', 'R', 'cp']]}, p: `Step 1: is it **parkinsonism**? Bradykinesia **plus** rigidity or rest tremor.

Step 2: is Parkinson disease the cause?

| For it | Against it: red flags | Excludes it |
| Clear, large response to levodopa | Wheelchair within 5 years | Cerebellar signs |
| Dyskinesia from levodopa | Falls within 3 years | Cannot look down |
| Rest tremor of a limb | Severe low blood pressure or bladder failure within 5 years | Only the legs for over 3 years |
| Smell loss, or heart nerve loss on MIBG scan | Stridor; same on both sides from the start | A dopamine blocker explains it; normal dopamine scan |

The table shows the main items, not all of them.

- **Clinically established**: nothing that excludes it, at least **two** supports, **no** red flags.
- **Clinically probable**: nothing that excludes it, and at most two red flags, each balanced by a support.

Against expert diagnosis, the probable level had a sensitivity of about 95% and a specificity of about 89%. Review the diagnosis every 6 to 12 months: the course is the best test.`, q: {q: 'A man with slowness and rigidity cannot look down on command. By the 2015 criteria', o: ['Parkinson disease is excluded', 'Parkinson disease is established', 'One support cancels this sign', 'A normal smell test decides it'], a: 'Parkinson disease is excluded', w: 'A downward supranuclear gaze palsy is an absolute exclusion. Think of progressive supranuclear palsy.'}},
   {h: 'Which tests, and why', v: {f: 'mv-dat-abn2', cap: 'Dopamine transporter scan. A: a patient, only two dots remain. B: normal, two commas.'}, p: `The diagnosis is **clinical**. Tests answer special questions.

- **Dopamine transporter scan**: for a tremor that could be Parkinson disease or essential tremor. It is [[normal in essential tremor::fig:mv-dat-et~Two full commas in a person with essential tremor.]] and usually normal in drug-induced parkinsonism. It is abnormal in Parkinson disease, MSA and PSP, so it cannot separate these.
- **MRI**: to find other causes such as vessel disease, hydrocephalus or MSA. NICE does not advise it to diagnose Parkinson disease itself. The German guideline advises it early, for the differential diagnosis.
- **Swallow tail sign**: [[lost in many patients::fig:mv-swt~Iron-sensitive MRI. B: the sign is lost in Parkinson disease. C: the normal sign, outlined in blue.]], but healthy people can lack it too.
- **Under about 50**: test for [[Wilson disease::course.html#move/6]]. It is treatable.`, q: {q: 'A patient has typical one-sided slowness, rigidity and rest tremor. What does a dopamine scan add?', o: ['Little: the diagnosis is clinical', 'It proves Parkinson disease', 'It measures the survival time', 'It chooses the dose of levodopa'], a: 'Little: the diagnosis is clinical', w: 'It would be abnormal, but also in MSA and PSP. Use it when essential tremor is the question.'}}],
  k: ['Parkinsonism is bradykinesia plus rigidity or rest tremor.', 'One side first, and that side stays worse.', 'Early falls, early autonomic failure, no response to levodopa: think again.', 'The dopamine scan separates it from essential tremor, not from MSA or PSP.', 'Ask about smell, sleep, bowel and mood.'],
  x: [{q: 'A man of 62 has a right rest tremor and slow right finger taps. He is well and still plays golf. What is the best plan?', o: ['Refer him untreated and explain the likely diagnosis', 'Give haloperidol for the tremor and review in a month', 'Tell him that it is normal ageing of the hand', 'Send him to surgery for deep brain stimulation'], a: 'Refer him untreated and explain the likely diagnosis', w: 'NICE advises quick referral before treatment, so that the specialist sees the signs.'}, {q: 'Which patient is **least** likely to have Parkinson disease?', o: ['Slow on both sides since starting risperidone', 'Slow on the left, with loss of smell', 'Slow on the right, better with levodopa', 'Slow on the left, with a rest tremor'], a: 'Slow on both sides since starting risperidone', w: 'Symmetric onset after a dopamine blocker points to drug-induced parkinsonism.'}, {q: 'A tremor is almost gone when the arms go out, and comes back after ten seconds. This is', o: ['Re-emergent rest tremor', 'Essential tremor only', 'A functional tremor', 'Cerebellar tremor'], a: 'Re-emergent rest tremor', w: 'The delay after a new posture is typical of Parkinson disease.'}],
  r: [['Postuma et al. MDS clinical diagnostic criteria for Parkinson disease. Mov Disord 2015', 'https://doi.org/10.1002/mds.26424'], ['Fox et al. The 2015 criteria in autopsy-confirmed cases. NPJ Parkinsons Dis 2025', 'https://doi.org/10.1038/s41531-025-01206-6'], ['NICE NG71. Parkinson\'s disease in adults', 'https://www.nice.org.uk/guidance/ng71'], ['Hoglinger et al. German guideline on Parkinson disease. 2024', 'https://doi.org/10.1186/s42466-024-00325-4']]},
 {t: 'Treating Parkinson disease', m: 14, g: ['Choose a first drug with the patient', 'Recognise wearing-off, dyskinesia and impulse control disorder', 'Keep the patient safe in hospital'],
  s: [
   {h: 'The first drug', v: {lab: 'move/tremor/pdrest', cap: 'Real recording of a rest tremor in Parkinson disease. Tremor often responds less well to tablets than slowness does.'}, p: `No drug has been shown to slow the disease. We treat **symptoms**, when they matter to the patient. Exercise and physiotherapy help from the first day.

| Drug | For | Against |
| **Levodopa** with carbidopa or benserazide | Strongest effect on movement | More dyskinesia over the years |
| **Dopamine agonist**: pramipexole, ropinirole, rotigotine patch | Less dyskinesia | Impulse control disorder, sudden sleep, visions |
| **MAO-B inhibitor**: rasagiline, selegiline | Simple, once a day | Mild effect; interactions |

NICE: if symptoms affect **quality of life**, offer levodopa. If they do not, choose any of the three with the patient. The German guideline prefers an agonist or MAO-B inhibitor in biologically younger people. Both say: discuss it, and do not hold back levodopa from someone who needs it.

Avoid **anticholinergics**: they cause confusion, dry mouth and retention, above all in older people.`, q: {q: 'A man of 74 with mild memory trouble cannot dress himself because of Parkinson disease. Best first drug?', o: ['Levodopa', 'Trihexyphenidyl', 'Pramipexole', 'Amantadine'], a: 'Levodopa', w: 'It works best and is less likely to cause visions than an agonist. An anticholinergic would worsen his memory.'}},
   {h: 'When the effect wears off', v: {f: 'mv-pegj', cap: 'A tube through the stomach wall (A) and on towards the jejunum (B), used to give levodopa gel by pump.'}, p: `After some years the response becomes uneven.

- **Wearing-off**: slowness returns before the next dose. Give smaller doses more often, or **add** a dopamine agonist, a MAO-B inhibitor or a **COMT inhibitor** (entacapone, opicapone).
- **Dyskinesia**: flowing, chorea-like movement, usually when the dose is at its peak. Lower the single dose; if that fails, add **amantadine**.
- **Freezing**: the feet stick at doorways. Try stepping over a line on the floor or a beat.

Ask the patient to keep a diary of good and bad hours for three days.

**Think of advanced treatment** with any of these: **5 or more** levodopa doses a day, **2 hours or more** of "off" time a day, or **1 hour or more** of troublesome dyskinesia.`, d: `**Pumps** give a steady level: apomorphine or foslevodopa under the skin, or levodopa gel into the jejunum. The skin needs care, because [[painful lumps::fig:mv-fos-skin~Red, painful areas at the needle sites of a foslevodopa infusion.]] are common.`},
   {h: 'Deep brain stimulation', v: {f: 'mv-dbs', cap: 'Skull X-ray and CT: one electrode on each side, aimed at the subthalamic nucleus (arrows).'}, p: `Thin electrodes send pulses into the [[subthalamic nucleus::anat.html#stem/2/STh~STh]] or the pallidum. A [[battery in the chest::fig:mv-pump~Chest X-ray: the stimulator (solid arrow) and its leads (dashed arrow).]] powers them.

**Good candidate**: clear Parkinson disease that **still responds to levodopa** (at least a third better on a formal test), with fluctuations or dyskinesia that tablets cannot control, or a severe tremor that resists drugs.

**Poor candidate**: dementia, severe psychiatric illness, or atypical parkinsonism.

It treats what levodopa treats, and tremor. It does not help falls or speech that do not respond to levodopa.

! A patient with a stimulator needs a check of the device before any **MRI**, and no **diathermy**. Tell the surgeon and the radiologist.`, q: {q: 'Who is the best candidate for deep brain stimulation?', o: ['Good response to levodopa, but five hours "off" a day', 'No response to levodopa, and falls in the first year', 'Clear dementia with visions, on low doses', 'Mild tremor, one year after the diagnosis'], a: 'Good response to levodopa, but five hours "off" a day', w: 'The response to levodopa predicts the benefit. No response suggests another disease.'}},
   {h: 'Mind, sleep, blood pressure', v: {f: 'mv-campto', cap: 'Camptocormia in Parkinson disease. Left: before. Right: after steroids for inflamed back muscles found on biopsy, which is an unusual cause.'}, p: `These symptoms often hurt quality of life more than the tremor. Ask about each one.

- **Impulse control disorder**: gambling, shopping, eating, sex. Warn the patient **and the family** before you start an agonist, in words and on paper. Ask at every visit. Lower the agonist **slowly**.
- **Sudden sleep**: mostly with agonists. Warn the patient about driving.
- **Visions**: look for infection and other drugs. Reduce Parkinson drugs with a specialist. Then **quetiapine** at a low dose, or **clozapine** with blood monitoring. **Never olanzapine or haloperidol.**
- **Dementia**: a cholinesterase inhibitor such as rivastigmine; check the pulse and an ECG first.
- **Low blood pressure on standing**: review the drugs, then midodrine; fludrocortisone is second.
- **Dream enactment**: make the bedroom safe; melatonin or clonazepam.
- **Constipation, drooling, pain, depression**: all can be treated.`, q: {q: 'Since a new tablet, a careful accountant has lost his savings in online games. The likely drug is', o: ['Pramipexole', 'Rasagiline', 'Entacapone', 'Amantadine'], a: 'Pramipexole', w: 'Dopamine agonists carry the highest risk. Reduce it step by step: a sudden stop can cause a withdrawal syndrome.'}},
   {h: 'In hospital: time-critical drugs', v: {f: 'mv-pump', cap: 'A stimulator under the skin of the chest. This one had turned over and could not be charged. Ask what every chest device is.'}, p: `**A missed dose can harm.** Sudden withdrawal can cause a state like neuroleptic malignant syndrome, with rigidity, fever and aspiration.

1. **Write the home times**, not the ward times. Give each dose within 30 minutes.
2. **Cannot swallow?** Dispersible levodopa by tube. If that is not possible, a **rotigotine patch**, with specialist or pharmacist advice.
3. **Nausea?** **No metoclopramide, no prochlorperazine.** Domperidone or ondansetron after an ECG; not domperidone in heart disease, and not ondansetron with apomorphine.
4. **Agitated?** Look for infection, retention, pain and constipation. **No haloperidol.** If a drug is needed, a small dose of lorazepam.
5. **Pain, and a MAO-B inhibitor?** No pethidine and no tramadol.
6. **Before surgery**: keep the usual doses; tablets with clear fluid are usually allowed up to two hours before.
7. **Swallowing**: ask for an early assessment.

! Write on the front of the file: "Parkinson disease. Do not stop levodopa. No haloperidol, no metoclopramide."`, tool: {n: 'Try it: frozen after surgery', d: 'A man has been "nil by mouth" for two days. Decide what to do.', h: 'lab.html#move/cases/ward'}}],
  k: ['Levodopa works best; use it when quality of life suffers.', 'Warn about gambling and shopping before an agonist.', 'Never stop Parkinson drugs suddenly.', 'No haloperidol, metoclopramide or prochlorperazine.', 'Five doses, two hours off, or one hour of dyskinesia: refer for advanced treatment.'],
  x: [{q: 'A woman with Parkinson disease vomits after surgery. Her ECG shows a normal QT interval, and her heart is healthy. Choose', o: ['Ondansetron', 'Metoclopramide', 'Prochlorperazine', 'Haloperidol'], a: 'Ondansetron', w: 'The other three block dopamine in the brain. Ondansetron is possible when the QT is normal; watch for constipation and confusion.'}, {q: 'An hour after each levodopa dose, a man has flowing movements of both arms. He is not bothered and works well. You', o: ['Leave the treatment and explain the movements', 'Stop levodopa today to protect his brain', 'Give haloperidol to suppress the movements', 'Double the dose until the movements stop'], a: 'Leave the treatment and explain the movements', w: 'Peak-dose dyskinesia needs treatment only when it troubles the patient.'}, {q: 'A patient sees small animals on the floor. She has a fever and new urinary symptoms. First?', o: ['Treat the infection and review her drugs', 'Give olanzapine by mouth this evening', 'Stop all her Parkinson drugs at once', 'Add trihexyphenidyl for the visions'], a: 'Treat the infection and review her drugs', w: 'Look for the trigger first. Olanzapine worsens movement, and a sudden stop is dangerous.'}],
  r: [['NICE NG71. Parkinson\'s disease in adults', 'https://www.nice.org.uk/guidance/ng71'], ['Hoglinger et al. German guideline on Parkinson disease. 2024', 'https://doi.org/10.1186/s42466-024-00325-4'], ['Pringsheim et al. Early Parkinson disease: AAN guideline. Neurology 2021', 'https://doi.org/10.1212/WNL.0000000000012868'], ['Fox et al. MDS review of treatments for motor symptoms. Mov Disord 2018', 'https://doi.org/10.1002/mds.27372']]}]},

{n: 'Other tremors and look-alikes', d: 'What imitates Parkinson disease, and what shakes for other reasons.', l: [
 {t: 'What looks like Parkinson disease', m: 13, g: ['Find the drug-induced form', 'Recognise MSA, PSP, corticobasal syndrome and Lewy body dementia', 'Spot normal pressure hydrocephalus and vascular parkinsonism'],
  s: [
   {h: 'Red flags at the bedside', v: {f: 'mv-psp-hum', cap: 'Midline T1 MRI in progressive supranuclear palsy. The midbrain is thin on top of a normal pons, like the head of a hummingbird.'}, p: `Suspect another cause when one of these is present:

| You find | Think of |
| Falls in the first 3 years, slow up and down gaze | PSP |
| Fainting, bladder failure, stridor, ataxia | MSA |
| Visions, sharp and foggy days | Lewy body dementia |
| One useless, stiff, jerky arm | Corticobasal syndrome |
| Legs only, wide or magnetic steps | Vessels or hydrocephalus |
| Same on both sides, new drug | Drug-induced |
| No real benefit from levodopa | Any of these |

! Three checks take two minutes: blood pressure lying and standing, eyes up and down, and the drug list.`},
   {h: 'Drug-induced parkinsonism', v: {f: 'mv-dat-et', cap: 'A normal dopamine scan, here in essential tremor. In drug-induced parkinsonism the scan is usually normal too, because the nerve endings are intact.'}, p: `Dopamine-blocking drugs cause it: **antipsychotics** such as haloperidol and risperidone, and the antiemetics **metoclopramide** and prochlorperazine. Valproate can also do it.

It usually begins within weeks to months, often on **both sides**. Tremor may be mild.

**Treat by stopping or changing the drug.** Most people recover within about six months, but some take longer. If an antipsychotic is needed, change it together with the psychiatrist; do not simply stop it. If signs stay or are one-sided, the drug may have uncovered real Parkinson disease.`, q: {q: 'Slow and stiff on both sides, four months after starting haloperidol. Best first step?', o: ['Plan a change of drug with the psychiatrist', 'Add levodopa and keep the haloperidol dose', 'Stop haloperidol today without telling anyone', 'Add trihexyphenidyl for the rest of his life'], a: 'Plan a change of drug with the psychiatrist', w: 'The cause must go, but a sudden stop can bring psychosis back.'}},
   {h: 'MSA and PSP', v: {f: 'mv-hcb', cap: 'T2 MRI of the pons in two people with multiple system atrophy: pale lines form a cross.'}, p: `**Multiple system atrophy (MSA)** joins **autonomic failure** with parkinsonism or ataxia, after the age of 30.

- Blood pressure falls by 20/10 mmHg or more within 3 minutes of standing, with little rise of the pulse
- Retention or urge incontinence, erectile failure
- Stridor at night, cold dusky hands
- MRI: [[hot cross bun::lab.html#move/pics/hcb]], thin pons and cerebellum, [[putaminal rim::fig:mv-msap~T2 MRI in two people with MSA. A thin bright line on the outer edge of the putamen (arrows).]]
- Smell is usually kept, and levodopa helps little or for a short time

**Progressive supranuclear palsy (PSP)** begins at 40 or later.

- **Slow or absent vertical eye movements**
- **Unprovoked falls** within 3 years, often backwards
- Stiff neck, surprised face, early speech and swallowing trouble
- MRI: thin midbrain

When you tilt the head, the eyes still move in PSP. So the nuclei and nerves work, and the lesion is **above** them.`, q: {q: 'Slow, stiff, with a catheter for retention. Systolic pressure falls from 150 to 105 on standing and the pulse stays at 72. Think of', o: ['Multiple system atrophy', 'Progressive supranuclear palsy', 'Early Parkinson disease', 'Corticobasal syndrome'], a: 'Multiple system atrophy', w: 'Early severe autonomic failure. The pulse does not rise, so the cause is in the nerves, not simple dehydration.'}},
   {h: 'Corticobasal syndrome and Lewy body dementia', v: {f: 'mv-cbs', cap: 'Two years after onset of probable corticobasal degeneration. B: more atrophy of the left parietal lobe (red). C: low sugar use in the same place (green).'}, p: `**Corticobasal syndrome** is strikingly one-sided: a stiff, twisted, jerky arm that has "forgotten" what to do (**apraxia**). The person cannot recognise objects by touch. Some say that the hand has its own will. The tissue disease behind it varies and may be Alzheimer disease.

**Dementia with Lewy bodies**: fluctuating attention, repeated clear visions, REM sleep behaviour disorder, parkinsonism. If dementia comes before, or within one year of, the movement signs, use this name. If it comes later, it is Parkinson disease dementia. More in [[the dementia course::course.html#dementia/4]].

! In both Lewy body diseases avoid haloperidol. Severe and sometimes fatal reactions occur.`},
   {h: 'Legs worse than arms', v: {f: 'mv-nph-ca', cap: 'Coronal MRI in normal pressure hydrocephalus: large ventricles and a sharp angle between them (green lines).'}, p: `Small steps with good hands: think below the waist, then look at the ventricles and the vessels.

**Normal pressure hydrocephalus**: feet stuck to the floor, then slow thinking, then urgency or incontinence. MRI shows large ventricles, tight grooves at the top and a **sharp callosal angle**. Compare it with [[a healthy person::fig:mv-nph-norm~The same slice in a healthy person: a wider angle.]]. Removing cerebrospinal fluid as a test and then a **shunt** can improve walking. A tap that does not help does not rule out benefit.

**Vascular parkinsonism**: stepwise or slow, [[white matter disease::fig:mv-wmh~FLAIR MRI: white change beside the ventricles and old small infarcts.]] and small infarcts. Levodopa helps only some. Treat blood pressure, diabetes and smoking.

**Liver disease** can do it too, when [[manganese collects in the pallidum::lab.html#move/pics/mn]].`, q: {q: 'A woman of 76 walks as if her feet were glued to the floor. Her hands are quick. She leaks urine and thinks slowly. Next step?', o: ['MRI of the brain', 'A dopamine scan', 'A high dose of levodopa', 'Bladder surgery'], a: 'MRI of the brain', w: 'Gait, bladder and thinking: normal pressure hydrocephalus is a treatable cause.'}}],
  k: ['Early falls, early fainting, early dementia: question the diagnosis of Parkinson disease.', 'Read the drug list before you use a rare name.', 'PSP: vertical eyes and falls. MSA: autonomic failure.', 'Gait, bladder, thinking: look for hydrocephalus.', 'Avoid haloperidol and metoclopramide in all of them.'],
  x: [{q: 'A man of 58 has ataxia, loud breathing in at night and fainting. Which feature is an emergency sign?', o: ['Stridor', 'Ataxia', 'Slow speech', 'Cold hands'], a: 'Stridor', w: 'The vocal cords do not open well in MSA. He needs urgent airway and sleep assessment.'}, {q: 'Parkinsonism in a woman of 71 with cirrhosis. MRI shows both pallidi bright on T1 without contrast. The likely substance is', o: ['Manganese', 'Copper', 'Iron', 'Calcium'], a: 'Manganese', w: 'The liver normally removes it. Iron would be dark on T2, and calcium is best seen on CT.'}, {q: 'Visions, foggy days and stiffness began in the same year. A colleague orders haloperidol for the visions. You say', o: ['No: look for a trigger, and avoid this drug', 'Yes: but give it only at night, in low dose', 'Yes: with an anticholinergic to protect him', 'No: give metoclopramide by injection instead'], a: 'No: look for a trigger, and avoid this drug', w: 'This is probably dementia with Lewy bodies. Severe sensitivity to antipsychotics is common.'}],
  r: [['Wenning et al. MDS criteria for multiple system atrophy. Mov Disord 2022', 'https://doi.org/10.1002/mds.29005'], ['Hoglinger et al. MDS criteria for progressive supranuclear palsy. Mov Disord 2017', 'https://doi.org/10.1002/mds.26987'], ['McKeith et al. Dementia with Lewy bodies, fourth consensus. Neurology 2017', 'https://doi.org/10.1212/WNL.0000000000004058'], ['Drug-induced parkinsonism: a structured approach. Cureus 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12757197/']]},
 {t: 'Tremor and dystonia', m: 12, g: ['Separate rest, postural and kinetic tremor', 'Diagnose and treat essential tremor', 'Recognise dystonia and know its main treatment'],
  s: [
   {h: 'Ask when, not how fast', v: {lab: 'move/tremor/ethold', cap: 'Real recording: a man with essential tremor holds his arms out. Both wrists shake five to six times a second. At rest they were quiet.'}, p: `Most tremors beat 4 to 8 times a second, so the **speed rarely gives the diagnosis**. The moment does.

| When | Name | Think of |
| Hands in the lap | Rest tremor | Parkinson disease |
| Arms held out | Postural | Essential tremor, enhanced normal tremor |
| During movement | Kinetic | Essential tremor |
| Grows near the target | Intention | Cerebellum |
| Only in one task | Task-specific | Dystonia |

In the recordings, [[this man::lab.html#move/tremor/pdrest]] with Parkinson disease and [[this man::lab.html#move/tremor/ethold]] with essential tremor have similar speeds, about 4 and 5 to 6 a second. One shakes at rest, the other in action.

Real life is less tidy. Some people with essential tremor also shake a little at rest, and some with Parkinson disease [[shake with arms out::lab.html#move/tremor/pd2hold]].`, tool: {n: 'Try it: rest, arms out, drinking', d: 'Follow one man with essential tremor through three tasks.', h: 'lab.html#move/tremor/etrest'}},
   {h: 'Essential tremor', v: {f: 'mv-spiral', cap: 'Three people with essential tremor traced the printed spiral. The blue line waves across the track. Red arrows mark loops, which are not specific.'}, p: `The definition is simple: **action tremor of both arms, for at least 3 years, with no other neurological signs**. Head or voice may join. Often a parent has it, and a little alcohol may ease it, but neither is needed for the diagnosis.

Look for what does **not** fit: slowness, rigidity, loss of smell (Parkinson disease); a twisted posture (dystonia); unsteady gait (cerebellum). An older man with tremor **and** ataxia may have [[FXTAS::lab.html#move/pics/fxt]].

**Enhanced normal tremor** is fine and fast. Check **thyroid function**, anxiety, caffeine and drugs: salbutamol, valproate, lithium.

A **functional tremor** changes when attention is drawn away, or takes over the beat that you ask the other hand to tap.`, q: {q: 'A tremor of both hands with arms out began six weeks ago in a woman who has lost 8 kg. First test?', o: ['Thyroid function', 'Dopamine scan', 'Brain biopsy', 'Genetic panel'], a: 'Thyroid function', w: 'New, both sides, with weight loss: think of an overactive thyroid. Essential tremor needs three years.'}},
   {h: 'Treating essential tremor', v: {f: 'mv-et-prepost', cap: 'Drawings by one person with essential tremor. Left: before treatment. Right: one year after focused ultrasound of the thalamus.'}, p: `Treat only if it bothers the person. Heavier cups, a cup lid and less caffeine are a good start.

**Tablets**: **propranolol** or **primidone** are the usual first choices.

- Propranolol: **not in asthma**, heart block or a very slow pulse
- Primidone: start very low, because sleepiness and unsteadiness are common at first

Be honest about the evidence. In 2026 the Movement Disorder Society rated it **insufficient for every drug**, because the trials are small and short. The 2019 review had called these two and topiramate useful. The review is not a guideline, and it says that both remain cheap and available options.

**If tablets fail** and daily life suffers: [[a lesion in the thalamus::fig:mv-mrgfus~T2 MRI: a small lesion in the left thalamus made with focused ultrasound. It treats the right hand.]] with focused ultrasound, or deep brain stimulation.`},
   {h: 'Dystonia', v: {f: 'mv-cd-latero', cap: 'Cervical dystonia: the head is pulled towards one shoulder. The eyes were pixelated by the authors.'}, p: `**Dystonia** is sustained or repeated muscle contraction that gives an abnormal, patterned movement or posture. Action makes it worse. It may be jerky and look like tremor.

- **Focal**: [[neck::lab.html#move/pics/ret]], eyelids, jaw, voice, or [[the writing hand::fig:mv-writer~A: writer's cramp in the right hand. B: the other hand writes with a normal posture.]]
- **Generalised**: often begins in a child's leg, often genetic

Clues: a **sensory trick**, and the same pattern each time.

**Treatment**: **botulinum toxin** is the main treatment of focal dystonia and is repeated every few months. For severe generalised forms, consider deep brain stimulation of the pallidum.

! A child or young adult with dystonia deserves two things: a test for **Wilson disease** and a trial of **levodopa**. Dopa-responsive dystonia is rare, but the response can be dramatic.`, q: {q: 'A woman\'s hand cramps only when she writes. Otherwise it is normal. Best treatment to discuss?', o: ['Botulinum toxin', 'Levodopa for life', 'Splint for the wrist', 'Haloperidol'], a: 'Botulinum toxin', w: 'It is a focal, task-specific dystonia.'}}],
  k: ['Ask when the tremor appears. Speed rarely decides.', 'Essential tremor: both arms, action, 3 years, nothing else.', 'No propranolol in asthma.', 'Focal dystonia: botulinum toxin.', 'Young with dystonia: copper tests and a trial of levodopa.'],
  x: [{q: 'A man of 72 shakes when he pours tea. At rest his hands are still, and finger taps are fast and wide. He has asthma. If he wants a tablet, choose', o: ['Primidone, starting very low', 'Propranolol, starting very low', 'Levodopa, starting very low', 'Haloperidol, starting very low'], a: 'Primidone, starting very low', w: 'Essential tremor. Propranolol can cause bronchospasm in asthma.'}, {q: 'The tremor becomes large as the finger nears your finger, and the gait is wide. The lesion is in the', o: ['Cerebellum', 'Substantia nigra', 'Motor neurons', 'Neck muscles'], a: 'Cerebellum', w: 'Intention tremor with ataxia.'}, {q: 'You ask a patient to tap 3 times a second with the left hand. The right-hand tremor changes to the same beat. This suggests', o: ['A functional tremor', 'Parkinson disease', 'Essential tremor', 'A cerebellar tremor'], a: 'A functional tremor', w: 'This is called entrainment. It is a positive sign, so you can explain the diagnosis with confidence.'}],
  r: [['Bhatia et al. Consensus statement on the classification of tremors. Mov Disord 2018', 'https://doi.org/10.1002/mds.27121'], ['Update on medical treatments for essential tremor: MDS review. Mov Disord 2026', 'https://doi.org/10.1002/mds.70184'], ['Albanese et al. Definition and classification of dystonia. Mov Disord 2025', 'https://doi.org/10.1002/mds.30220'], ['PADS smartwatch recordings. PhysioNet 2024', 'https://doi.org/10.13026/m0w9-zx22']]}]},

{n: 'Too much movement, and emergencies', d: 'From chorea to the drug reactions that cannot wait.', l: [
 {t: 'Chorea, jerks, ataxia, Wilson disease and drug emergencies', m: 14, g: ['Work up chorea, jerks and ataxia', 'Never miss Wilson disease', 'Treat acute dystonia, neuroleptic malignant syndrome and serotonin syndrome'],
  s: [
   {h: 'Chorea and Huntington disease', v: {f: 'mv-hd', cap: 'Juvenile Huntington disease. C: small lentiform nuclei. D: the heads of the caudate are flat, so the front horns of the ventricles are wide.'}, p: `| Situation | Think of |
| A parent with the same | Huntington disease |
| Child, sore throat weeks or months ago | Sydenham chorea |
| Young woman | Lupus, antiphospholipid antibodies, pregnancy, the pill |
| Older, one side, sudden | Stroke, [[high glucose::lab.html#move/cases/sugar]] |
| Any age | Thyroid, drugs, Wilson disease |

**Huntington disease** is dominant: each child has a 50% risk. A CAG repeat in the HTT gene is too long: **40 or more** causes it, 36 to 39 may. Mood and planning often change before the chorea. Healthy relatives need genetic counselling **before** a test.

Treat chorea only if it troubles the patient. Tetrabenazine is a first choice, but **not with depression that is poorly controlled or with suicidal thoughts**. The same warning goes for deutetrabenazine. A second-generation antipsychotic is then an alternative.

**Sydenham chorea** is a major sign of **acute rheumatic fever**. Listen to the heart and arrange an **echocardiogram**, treat the streptococcus with penicillin (ask about allergy), then continue prevention.`, d: `**Tics** begin in childhood. Several motor tics and at least one vocal tic for more than a year, beginning before 18, is **Tourette syndrome**. Ask about ADHD and obsessive-compulsive symptoms: they often trouble the child more than the tics. Mild tics need only explanation. If they disturb, a behaviour therapy called **CBIT** is a good first choice, before drugs.`, q: {q: 'A healthy woman of 22 asks for a Huntington test because her father has the disease. First step?', o: ['Genetic counselling', 'The test today', 'MRI of the brain', 'Refuse the test'], a: 'Genetic counselling', w: 'She may choose to know or not to know. She needs time, information and support first.'}},
   {h: 'Jerks and ataxia', v: {f: 'mv-sca23', cap: 'Midline T1 MRI in a genetic ataxia (SCA23). The cerebellum has shrunk; the rest of the brain is kept.'}, p: `**Myoclonus** is a jerk like an electric shock. In an ill or drowsy patient look at the kidney, liver, carbon dioxide and drugs, and treat the cause. For [[cortical myoclonus::fig:mv-cortmyo~Muscle recording from both arms: very short bursts strike many muscles at almost the same moment.]] levetiracetam is generally the first drug.

**Ataxia**: the speed of onset gives the cause.

- **Minutes to hours**: stroke, bleed, alcohol, drugs, [[thiamine deficiency::lab.html#dementia/pics/wer]]
- **Days to weeks**: infection, inflammation, antibodies from a tumour
- **Months to years**: genetic, MSA, alcohol, vitamin B12 or E deficiency, Wilson disease

! Sudden ataxia with headache, vomiting or drowsiness is a **cerebellar stroke or bleed** until shown otherwise. Swelling can block the CSF and press on the brainstem. Scan now and call the neurosurgeon.`, d: `**Friedreich ataxia** is recessive and usually begins in young people: ataxia, **absent reflexes**, lost position sense, scoliosis. Heart muscle disease is the leading cause of death, so do an ECG and an echocardiogram, and check glucose. Most **spinocerebellar ataxias** are dominant.`, q: {q: 'Sudden vomiting, headache and inability to walk in a man of 60. His arms are strong. What now?', o: ['CT of the head now', 'Vestibular exercises', 'Gene test for ataxia', 'Vitamin B12 level first'], a: 'CT of the head now', w: 'A cerebellar bleed or stroke. A normal CT does not exclude an infarct, so go on to MRI.'}},
   {h: 'Wilson disease', v: {f: 'mv-kf-slit', cap: 'Slit lamp photograph of a child with Wilson disease. A golden-brown ring of copper at the edge of the cornea.'}, p: `Both copies of the **ATP7B** gene are faulty, so copper cannot leave the liver. It damages the liver, then the brain. It is recessive: ask about related parents.

**Test every young person with** tremor, dystonia, parkinsonism, slurred speech, falling marks or new psychiatric illness.

1. **Ceruloplasmin**: usually below 14 mg/dL (normal over 20). A normal value does **not** exclude it.
2. **24-hour urine copper**: over 100 micrograms is typical, over 40 is suspicious.
3. **Slit lamp**: a ring in about 90% with neurological disease, but absent in many with liver disease only.
4. **MRI**: [[putamen::fig:mv-wilson-bg~T1 and T2 MRI: mixed bright and dark signal in both putamina (arrows).]], thalamus, sometimes [[the face of the panda::fig:mv-panda~T2 MRI of the midbrain in Wilson disease.]].

A **Leipzig score** of **4 or more** makes the diagnosis.

**Treatment is lifelong.** Penicillamine or trientine remove copper; zinc blocks its uptake. Penicillamine can make neurological signs worse at first, so a specialist raises it slowly. Never stop it, not even in pregnancy, when a specialist adjusts the dose: stopping can cause fatal liver failure. **Screen every brother and sister.**`, tool: {n: 'Try it: falling marks, falling cups', d: 'Work through a student with a large tremor.', h: 'lab.html#move/cases/marks'}},
   {h: 'Acute dystonia', v: {f: 'mv-acutedys', cap: 'Acute dystonia of the neck. Here it followed the chemotherapy drug ifosfamide, a rare cause. The eyes are covered.'}, p: `Twisted neck, locked jaw or [[eyes fixed upwards::fig:mv-oculo~An oculogyric crisis in an awake man taking aripiprazole.]], usually within **four days** of an antipsychotic or metoclopramide. The person is **awake** and can answer, so it is not a seizure. Check temperature, neck and wounds: meningitis and tetanus also stiffen neck and jaw.

1. **Airway first.** Stridor means laryngeal dystonia: oxygen, airway team, treat at once.
2. **Benztropine 1 to 2 mg IV or IM**, or **diphenhydramine 50 mg IV** (children 1 mg/kg, at most 50 mg). Take care in glaucoma and urinary retention. Check local guidance.
3. No relief after 15 to 30 minutes? Repeat once. Still no relief: **think again.**
4. Tablets for some days, because it can return. Stop the drug and record it.`, d: `Other reactions to the same drugs:

- **Akathisia**, days to weeks: cannot sit still. It is mistaken for agitation, and a higher dose makes it worse.
- **Parkinsonism**, weeks to months: slow and stiff on both sides.
- **Tardive dyskinesia**, months to years: chewing, tongue and lip movements that often stay. Valbenazine and deutetrabenazine have the best evidence. Anticholinergics do not help and can make it worse.`, q: {q: 'Jaw locked, neck twisted and a harsh noise on breathing in, one hour after an injection of haloperidol. First?', o: ['Secure the airway, and give an anticholinergic', 'Send her for a CT of the head and the neck', 'Give one more injection of haloperidol now', 'Wait for the tetanus antibody result first'], a: 'Secure the airway, and give an anticholinergic', w: 'The noise is stridor. Laryngeal dystonia can close the airway.'}},
   {h: 'Hot, stiff and confused: NMS or serotonin?', v: {f: 'mv-emg', cap: 'Muscle recordings of tremor (1), myoclonus (2) and dystonia (3). In serotonin syndrome look for tremor, jerks and clonus.'}, p: `| | Serotonin syndrome | Neuroleptic malignant syndrome |
| Cause | Serotonin drugs, often two together | Dopamine blocker, or Parkinson drugs stopped |
| Start | Within 24 hours | Over days |
| Reflexes | Brisk, **clonus** | Reduced |
| Tone | Raised, more in the legs | **Lead pipe** |
| Bowel | Active, diarrhoea | Quiet |

**Hunter criteria**: a serotonin drug plus **one** of these: spontaneous clonus; provoked or eye clonus with agitation or sweating; tremor with brisk reflexes; raised tone, over 38 degrees and clonus. Think of **linezolid** and **tramadol**.

**NMS**: rigidity usually comes **before** the fever, and about one in five has no fever at first. Creatine kinase is high.

**In both**

1. **Stop the drug.** In NMS after a stopped Parkinson drug, **give it back**.
2. Fluids, cooling, monitor, ECG, potassium, creatine kinase, urine output.
3. **Call intensive care early**, and treat for infection if you cannot exclude it.
4. Serotonin: **benzodiazepine**; cyproheptadine may be added. NMS: bromocriptine or dantrolene only with a specialist. The evidence for these is weak.

! Paracetamol does little for this fever, because the heat comes from the muscles. A temperature that keeps rising needs sedation, paralysis and ventilation in intensive care.`, tool: {n: 'Try it: stiff as a pipe', d: 'Then open the next case, the jumping ankles, and compare the two.', h: 'lab.html#move/cases/hot'}}],
  k: ['Sydenham chorea means look at the heart.', 'Sudden ataxia needs a scan now.', 'Young with a movement disorder: test for Wilson disease. A normal ceruloplasmin does not exclude it.', 'Awake and twisted after a new drug: acute dystonia. Listen for stridor.', 'NMS: days, stiff, slow reflexes. Serotonin: hours, clonus, brisk reflexes. Stop the drug first.'],
  x: [{q: 'A man of 23 has slurred speech, dystonia and abnormal liver tests. Ceruloplasmin is normal. What next?', o: ['Urine copper and a slit lamp examination', 'Exclude Wilson disease and stop the tests', 'Begin levodopa and see him in six months', 'Diagnose Huntington disease by the story'], a: 'Urine copper and a slit lamp examination', w: 'Ceruloplasmin can be normal, also because it rises with inflammation.'}, {q: 'A man with schizophrenia is stiff, mute and sweating. Temperature is 37.4. Creatine kinase is 9000. What do you do?', o: ['Stop the antipsychotic and admit him to high care', 'Continue the drug, since he does not have a fever', 'Give metoclopramide for nausea and discharge him', 'Double the antipsychotic dose for catatonic illness'], a: 'Stop the antipsychotic and admit him to high care', w: 'NMS may have no fever at first. Rigidity, a changed mind and a high creatine kinase are enough to act.'}, {q: 'Which pair of findings separates serotonin syndrome from NMS best?', o: ['Clonus, and onset within hours', 'Fever, and a fast heart rate', 'Sweating, and confusion', 'High pressure, and restlessness'], a: 'Clonus, and onset within hours', w: 'The other findings occur in both.'}],
  r: [['Wilson disease: summary of the AASLD guidance. Hepatol Commun 2023', 'https://doi.org/10.1097/HC9.0000000000000150'], ['International guidelines for the treatment of Huntington disease. Front Neurol 2019', 'https://doi.org/10.3389/fneur.2019.00710'], ['Early recognition of neuroleptic malignant syndrome. Cureus 2026', 'https://doi.org/10.7759/cureus.114485'], ['Dunkley et al. The Hunter criteria. QJM 2003', 'https://doi.org/10.1093/qjmed/hcg109']]}]}
]};
