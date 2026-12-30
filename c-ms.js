/* Course: multiple sclerosis. Diagnosis follows the 2024 revision of the McDonald criteria. */
(window.COURSES = window.COURSES || {}).ms = {n: 'Multiple sclerosis', short: 'MS', lead: 'Seven lectures: what the immune system does, how attacks look, how to read the MRI, how to make the diagnosis without over-calling it, and how to treat.',
note: 'Diagnosis follows the 2024 McDonald criteria (Montalban et al., Lancet Neurology 2025). Drug approvals and safety rules differ by country and change often, so check your local guidance before you act.',
units: [
{n: 'Understand', d: 'The disease and its attacks.', l: [
 {t: 'What MS is', m: 11, g: ['Explain MS in two sentences to a patient', 'Describe what happens inside a plaque', 'Name the risk factors and courses'],
  s: [
   {h: 'Patches of lost myelin', v: {f: 'ms-histo', cap: 'Real tissue stained for myelin (left): the pale area has lost it. Right: immune cells crowd the edge.'}, p: `In MS the immune system attacks myelin in the **brain**, [[spinal cord::msfig:0]] and [[optic nerves::fig:ms-on~A bright swollen right optic nerve (b, c) and a lesion touching the cortex (a).]]. Patches of inflammation ([[plaques::mri:case2/pv/1]]) appear in different places at different times. Signals slow or stop, and over years axons are lost.

It usually begins between **20 and 40**, about two to three times more often in women. It is a leading cause of disability in young adults that is not due to injury.`},
   {h: 'Two processes at once', v: {f: 'ms-prl', cap: 'MRI of a living patient: a dark iron rim (circled) marks a plaque that is still slowly burning.'}, p: `1. **Relapsing inflammation.** T and B cells cross the blood-brain barrier and cause new plaques. Visible as attacks and [[new MRI lesions::cmp:pair4/0]]. Present drugs stop this well.
2. **Smouldering damage.** Behind a closed barrier, microglia at the edge of old plaques keep injuring axons. This causes slow worsening without attacks. Present drugs do little here.

Both run from the start. Early on the first dominates; later the second.`, q: {q: 'A patient has had no relapses or new lesions for five years but walks less each year. What explains it?', o: ['Smouldering damage behind a closed barrier', 'Hidden relapses', 'A wrong diagnosis in every case', 'Drug side effects'], a: 'Smouldering damage behind a closed barrier', w: 'This is progression independent of relapse activity. Still check for another cause, such as cord compression.'}},
   {h: 'Why it happens', v: {f: 'os-glia', cap: 'The oligodendrocyte is the cell whose myelin is attacked.'}, p: `No single cause. The pieces known so far:

- **Epstein-Barr virus**: almost everyone with MS has had it. In a study of over 10 million US soldiers, infection raised the risk about 32 times.
- **Genes**: HLA-DRB1*15:01. A brother or sister has roughly a 2 to 4% risk.
- **Low vitamin D** and little sunlight, **smoking**, **obesity in adolescence**.

MS is not inherited in a simple way and is not contagious.`},
   {h: 'Courses', v: {f: 'ms-new', cap: 'Baseline, follow-up and the difference between them: one new silent lesion in the cerebellum (red circles).'}, p: `| Course | Meaning |
| Relapsing-remitting | Attacks with recovery; about 85 to 90% at the start |
| Secondary progressive | Steady worsening after a relapsing phase |
| Primary progressive | Steady worsening from the start, 10 to 15%, often stiff legs |

Add two words to each: **active** or not (new attacks or lesions) and **progressing** or not. Most new lesions cause **no symptoms**, which is why MRI is repeated.`}],
  k: ['Inflammation makes attacks; smouldering damage makes slow decline.', 'Epstein-Barr virus is close to a necessary step, not a sufficient one.', 'Most new lesions are silent.', 'Describe a patient as active or not, progressing or not.'],
  x: [{q: 'Which cell\'s myelin is attacked in MS?', o: ['Oligodendrocyte', 'Schwann cell', 'Astrocyte', 'Microglia'], a: 'Oligodendrocyte', w: 'MS affects central myelin, including the optic nerve.'}, {q: 'The infection most strongly linked to later MS is', o: ['Epstein-Barr virus', 'Influenza', 'Campylobacter', 'Varicella zoster'], a: 'Epstein-Barr virus', w: 'Campylobacter is linked to Guillain-Barré syndrome.'}, {q: 'Stiff legs worsening for two years from the start, no attacks, bands in the CSF. The course is', o: ['Primary progressive', 'Relapsing-remitting', 'Secondary progressive', 'Benign'], a: 'Primary progressive', w: 'Progression from onset, usually as a spastic paraparesis.'}],
  r: [['Bjornevik et al. Epstein-Barr virus and MS. Science 2022', 'https://doi.org/10.1126/science.abj8222']]},
 {t: 'Attacks and examination', m: 12, g: ['Recognise the typical first attacks', 'Separate a relapse from a pseudo-relapse', 'Examine for the signs that matter'],
  s: [
   {h: 'What counts as an attack', v: {hh: 5, cap: ''}, p: `New or worse neurological symptoms lasting **at least 24 hours**, without fever or infection, and at least 30 days after the last one. They build over **days**, last weeks, and usually improve.

Sudden onset in seconds is a stroke. Steady worsening over months is a tumour or a metabolic disease.

**Pseudo-relapse:** old symptoms return with fever, heat, a urine infection or exhaustion. The plaque is old; conduction fails for a while. Treat the trigger. Always send a **urine test** before giving steroids.`, q: {q: 'A woman with known MS has a weak right leg again, exactly as three years ago, with fever and burning urine. This is', o: ['A pseudo-relapse', 'A new relapse', 'A stroke', 'Drug failure'], a: 'A pseudo-relapse', w: 'Treat the infection first. Steroids now would add risk without benefit.'}},
   {h: 'Optic neuritis', v: {f: 'ms-on', cap: 'A bright swollen right optic nerve (b, c) and a lesion touching the cortex (a). Together they met the 2024 criteria.'}, p: `Vision fades in **one eye over days**, with **pain on eye movement**. Colours, red above all, look washed out. There is a **relative afferent pupillary defect**. The disc is normal in two thirds, because the inflammation is behind the eye.

Most people regain good vision within weeks to months.

| Not typical of MS | Think of |
| Both eyes, or very severe | NMOSD, MOGAD |
| Marked disc swelling | MOGAD |
| No pain, no recovery | Ischaemia, compression, Leber |`},
   {h: 'Spinal cord attack', v: {img: 'img/ms_cord_inflam.jpg', dark: 1, cap: 'Row A is MS: a short lesion at the edge of the cord.', src: 'Cacciaguerra et al., Front Neurol 2022, CC BY 4.0'}, p: `Partial and lopsided: numbness climbing from the feet over days, a tight band around the chest, a clumsy "useless" hand, urgency.

**Lhermitte sign**: an electric shock down the spine on bending the neck, from a plaque in the [[dorsal columns::anat.html#cord/C4/gr+cu~cu]] of the neck.

A **complete** cord syndrome with [[a lesion of three or more vertebral segments::msfig:0]] is not typical MS.`},
   {h: 'Brainstem attack', v: {f: 'ino', cap: 'First attack of MS: bilateral internuclear ophthalmoplegia. Neither eye turns in fully on side gaze.'}, p: `Double vision, facial numbness, vertigo, unsteadiness.

**Internuclear ophthalmoplegia** is the most typical sign: the eye fails to turn in and the other eye shakes. The cut is in the [[MLF::anat.html#paths/mlf]]. In a young adult, on both sides, it is almost always MS.

**Trigeminal neuralgia** before the age of about 40 should also make you think of MS.`, tool: {n: 'Try it: see the pathway', d: 'Follow the MLF from the pons to the midbrain and read what a cut does.', h: 'anat.html#paths/mlf'}},
   {h: 'The hidden symptoms', v: {f: 'ms-oct', cap: 'A retinal scan can show nerve fibre loss in an eye the patient calls normal.'}, p: `Fatigue is the commonest complaint and a main reason people stop work. Ask also about **bladder, bowel, sex, mood, memory, sleep and pain**. Patients rarely raise these themselves.

**Expanded Disability Status Scale (EDSS)**: 0 is normal, 3 moderate disability but walking fully, 6 needs a stick for 100 metres, 7 uses a wheelchair, 10 death from MS. It measures walking most and thinking least.`}],
  k: ['An attack builds over days and lasts more than 24 hours, without fever.', 'Check urine before steroids.', 'Optic neuritis: pain, colour loss, afferent defect, one eye.', 'Bilateral internuclear ophthalmoplegia in the young: MS.'],
  x: [{q: 'Which feature argues against MS optic neuritis?', o: ['Severe loss in both eyes at once', 'Pain on eye movement', 'Washed-out colours', 'Recovery over weeks'], a: 'Severe loss in both eyes at once', w: 'Test for AQP4 and MOG antibodies.'}, {q: 'An electric shock down the back on bending the neck means', o: ['A lesion in the cervical cord', 'A lumbar disc', 'A brainstem stroke', 'Anxiety'], a: 'A lesion in the cervical cord', w: 'Lhermitte sign. It also occurs with B12 deficiency and cord compression.'}, {q: 'EDSS 6 means the patient', o: ['Needs a stick to walk about 100 metres', 'Is bedbound', 'Walks normally', 'Has only visual symptoms'], a: 'Needs a stick to walk about 100 metres', w: 'EDSS 7 is wheelchair for most of the day.'}]}]},

{n: 'Diagnose', d: 'MRI, criteria and mimics.', l: [
 {t: 'Reading the MRI', m: 13, g: ['Find and name lesions in the typical places', 'Use the central vein and the iron rim', 'Compare an old scan with a new one'],
  s: [
   {h: 'Which sequence shows what', v: {f: 'ms-dis', cap: 'Typical MS lesions in four places (a to d), and ways to show spread in time (e to g).'}, p: `| Sequence | Shows |
| [[FLAIR::mri:case2/dw/0]] | Lesions near ventricles and cortex: the main sequence |
| T2 | Lesions in the brainstem, cerebellum and cord |
| T1 with gadolinium | **New** lesions: they enhance for about 2 to 8 weeks |
| T1 dark ([["black holes"::mri:case2/it/0/0/t1]]) | Old lesions with axon loss |
| SWI | Central vein and iron rim |`},
   {h: 'The typical places', v: {f: 'ms-dawson', cap: 'Oval lesions at right angles to the ventricles: Dawson fingers (arrows).'}, p: `1. [[Periventricular::mri:case2/pv/1]]: touching the ventricle, oval, pointing away from it. These are [[Dawson fingers::mri:case2/pv/1/2]], plaques around small veins.
2. [[Cortical or juxtacortical::mri:case2/jc/0]]: touching the cortex, no white matter between.
3. [[Infratentorial::mri:case2/it/0]]: pons surface, floor of the fourth ventricle, cerebellar peduncles.
4. [[Spinal cord::msfig:0]]: short, under two segments, at the edge.
5. [[Optic nerve::msfig:2]]: added in 2024.

Lesions in the [[deep white matter::mri:case2/dw/0]] that touch nothing do not count toward the diagnosis.`, q: {q: 'A 58-year-old with hypertension has ten small round spots in deep white matter. None touches a ventricle or the cortex. This is', o: ['Probably small vessel disease', 'Definite MS', 'Probable MS', 'Tumour'], a: 'Probably small vessel disease', w: 'Wrong place, wrong shape, wrong age and a better explanation.'}, tool: {n: 'Try it: read three real MS brains', d: 'Name the place of five lesions by eye, then switch the lesion colours on to check.', h: 'ms.html#mri'}},
   {h: 'Two new markers', v: {f: 'ms-cvs', cap: 'Central vein sign (circled): a dark line through the middle of the plaque, confirmed in three planes.'}, p: `**Central vein sign.** MS plaques form around a vein. The "Select 6" rule: positive if **6 or more** lesions show a vein, or most of them do when there are fewer than ten.

**Paramagnetic rim lesion.** A dark rim of iron-filled microglia. **One** is enough. It is very specific and also predicts faster disability.

Both separate MS from migraine and small vessel disease, which matters most over the age of 50.`},
   {h: 'Old scan, new scan', v: {f: 'ms-new', cap: 'Subtraction (right) makes a new lesion obvious.'}, p: `A [[new T2 lesion::cmp:pair4/0]] or an **enhancing** lesion means activity. Use the same scanner and protocol, or small differences in position will look like change.

Get a **new baseline 3 to 6 months** after starting a drug, because lesions can appear before it works. Compare later scans with that one.`, tool: {n: 'Try it: hunt for new lesions', d: 'Flick between two scans of the same patient and mark what changed, then reveal the experts\' answer.', h: 'ms.html#compare'}},
   {h: 'The cord', v: {img: 'img/ms_cord_evol.jpg', dark: 1, cap: 'Months later: the MOGAD lesion has gone, the NMOSD lesion shrank, the MS lesion left a scar.', src: 'Sechi et al., Front Neurol 2022, CC BY 4.0'}, p: `Image the cord at least once. Ageing and migraine **do not** cause cord lesions, so one [[typical cord lesion::msfig:0]] is strong evidence. It also predicts disability.

| | MS | NMOSD | MOGAD |
| Length | Short | 3 segments or more | Long or short |
| Position | Edge | Centre | Grey matter, conus |
| [[Later::msfig:3]] | Scar | Shrinks | Often disappears |`}],
  k: ['Periventricular, cortical, infratentorial, cord, optic nerve.', 'Deep white matter spots do not count.', 'Six central veins or one iron rim supports MS.', 'Take a new baseline 3 to 6 months after starting treatment.'],
  x: [{q: 'An enhancing lesion on T1 means it formed within about the last', o: ['Two months', 'Two years', 'Two days only', 'Six months'], a: 'Two months', w: 'Enhancement usually lasts 2 to 8 weeks. Longer than 3 months suggests another disease.'}, {q: 'Which finding is most useful in a 55-year-old with vascular risk and possible MS?', o: ['Central vein sign in most lesions', 'Many deep white matter spots', 'Mild brain shrinkage', 'A single lacune'], a: 'Central vein sign in most lesions', w: 'Small vessel lesions seldom have a central vein.'}, {q: 'Dawson fingers are', o: ['Oval lesions at right angles to the ventricle', 'Round lesions in the pons', 'Long cord lesions', 'Enhancing meninges'], a: 'Oval lesions at right angles to the ventricle', w: 'They follow the veins that run from the ventricle wall.'}]},
 {t: 'Making the diagnosis: McDonald 2024', m: 13, g: ['Apply dissemination in space and time', 'Use CSF, OCT and evoked potentials', 'Know when not to apply the criteria'],
  s: [
   {h: 'The idea', v: {f: 'ms-flow', cap: 'The 2024 criteria as a flowchart, for a person with typical symptoms.'}, p: `MS is damage in **more than one place**, usually at **more than one time**, with **no better explanation**. The third part is the one people skip.

Step one is always the same: is this a **typical** story? The criteria were built for people who probably have MS. Applied to anyone with white spots, they produce false diagnoses.`},
   {h: 'Dissemination in space', v: {f: 'ms-dis', cap: 'Four of the five places. The optic nerve is the fifth.'}, p: `**At least 2 of 5 places**: [[periventricular::mri:case2/pv/1]], [[cortical or juxtacortical::mri:case2/jc/0]], [[infratentorial::mri:case2/it/0]], [[spinal cord::msfig:0]], [[optic nerve::msfig:2]].

In a course that is progressive from the start, **two or more cord lesions** are also enough.

The optic nerve counts if MRI, **OCT** (difference between eyes of 6 µm or more in the nerve fibre layer, or 4 µm or more in the ganglion cell layer) or a delayed **visual evoked potential** proves it.`},
   {h: 'Then one more piece', v: {f: 'ms-vep', cap: 'Visual evoked potentials: the P100 wave is late in the right eye (B, D): 154 against 114 ms.'}, p: `| Places | You also need |
| 4 or 5 | Nothing more, with typical symptoms |
| 2 or 3 | **One** of: spread in time, positive CSF, central vein sign |
| 1 | Spread in time or positive CSF, **and** central vein sign or an iron rim |

**Spread in time** is an enhancing and a non-enhancing lesion on one scan, [[a new lesion later::cmp:pair4/0]], or a second attack.

**Positive CSF** is oligoclonal bands in the CSF and not in blood, or a raised **kappa free light chain index**. Bands are present in about 85 to 90%.`, q: {q: 'Typical optic neuritis, lesions beside the ventricle and in the pons, nothing enhances, CSF has bands. Is it MS?', o: ['Yes', 'No, wait for a second attack', 'No, bands do not count', 'Only with a cord lesion'], a: 'Yes', w: 'Two or three places plus positive CSF. No second attack is needed.'}, tool: {n: 'Try it: walk through seven patients', d: 'Load each practice case and decide before you read the verdict.', h: 'ms.html#criteria'}},
   {h: 'White spots found by accident', v: {f: 'ms-ris', cap: 'Incidental findings: central veins or other proof are needed, otherwise repeat the MRI in 4 to 6 months.'}, p: `**Radiologically isolated syndrome** is a scan typical of MS in a person without symptoms. In 2024 some of these people can be diagnosed with MS: **two or more places** plus spread in time, positive CSF, or the central vein sign.

About half of people with this finding have a first attack within ten years. Young age, cord lesions and bands raise the risk.`},
   {h: 'Slow down for these patients', v: {f: 'ms-cvs3', cap: 'Cortical lesions (a), a central vein (b), an iron rim (c).'}, p: `Ask for **extra proof** (cord lesion, CSF, central veins) when the person is:

- **50 or older**,
- has **headache disorder** or **vascular risk factors**,
- is a **child under 12**: test MOG antibodies first,
- has any **red flag** (next lecture).

About one in five to ten people sent to MS clinics with the label does not have MS. The usual reasons are migraine, small vessel disease, functional disorder and unspecific spots.`}],
  k: ['Typical story first, criteria second.', 'Two of five places, then one more piece of proof.', 'Four or five places: enough with a typical attack.', 'Over 50, headache or vascular risk: ask for stronger proof.'],
  x: [{q: 'Which place was added in 2024?', o: ['Optic nerve', 'Corpus callosum', 'Deep white matter', 'Thalamus'], a: 'Optic nerve', w: 'Shown by MRI, OCT or evoked potentials.'}, {q: 'A typical attack with one pontine lesion and positive bands. No central vein or rim. The diagnosis is', o: ['Not yet MS', 'MS', 'NMOSD', 'Stroke'], a: 'Not yet MS', w: 'With one place you need CSF or spread in time, and also a central vein sign or iron rim.'}, {q: 'Which can now replace oligoclonal bands?', o: ['Kappa free light chain index', 'CSF protein', 'IgG index alone', 'CSF white cells'], a: 'Kappa free light chain index', w: 'Faster, cheaper and less dependent on the reader.'}],
  r: [['Montalban et al. 2024 revisions of the McDonald criteria. Lancet Neurol 2025', 'https://doi.org/10.1016/S1474-4422(25)00270-4'], ['Open review of the 2024 criteria', 'https://doi.org/10.3390/biomedicines13112590']]},
 {t: 'Not MS: the mimics', m: 12, g: ['List the red flags', 'Separate NMOSD and MOGAD from MS', 'Choose the right antibody test'],
  s: [
   {h: 'Red flags', v: {f: 'cvt', cap: 'Not every lesion with headache in a young person is MS. This is a venous clot.'}, p: `- Onset in seconds, or steady over months
- Fever, weight loss, rash, mouth ulcers, dry eyes, arthritis
- Seizure, confusion or coma at the start
- **Both** optic nerves, severe, poor recovery
- A cord lesion of [[three or more segments::msfig:0]]
- Hiccups or vomiting for days
- Lesions that enhance for more than **3 months**, or enhancing meninges
- No bands in a long-standing "MS"`},
   {h: 'NMOSD', v: {img: 'img/ms_optic.jpg', dark: 1, cap: 'Optic nerve lesions: MOGAD (A, B) long and at the front; NMOSD (C) at the back and chiasm; MS (D) short.', src: 'Sechi et al., Front Neurol 2022, CC BY 4.0'}, p: `Antibodies against **aquaporin-4** on astrocytes. Severe optic neuritis, [[long cord lesions::msfig:0]], and the [[area postrema::anat.html#stem/33/Sol~Sol]] **syndrome**: hiccups, nausea and vomiting for more than two days.

Attacks do lasting harm, so prevention starts after the **first** one: anti-CD20, anti-IL-6 or complement inhibitors.

! Several MS drugs, including interferon beta, fingolimod and natalizumab, can make NMOSD **worse**. Test AQP4 before you start treatment if anything is not typical.`, q: {q: 'Hiccups and vomiting for a week, then both legs weak with a C2 to T3 cord lesion. Test first', o: ['AQP4 antibody', 'Oligoclonal bands', 'ANA', 'Vitamin B12'], a: 'AQP4 antibody', w: 'Area postrema syndrome with a long cord lesion.'}},
   {h: 'MOGAD', v: {img: 'img/ms_brain_evol.jpg', dark: 1, cap: 'MOGAD lesions (A, B) vanish at follow-up; MS lesions (E, F) stay.', src: 'Sechi et al., Front Neurol 2022, CC BY 4.0'}, p: `Antibodies against **MOG** on myelin. Children and young adults. Swollen optic discs, long optic nerve lesions with sheath enhancement, ADEM, fluffy brain lesions that later **disappear**.

It responds very well to steroids and tends to flare when they are stopped quickly. Many have only one attack. Test with a **cell-based assay**, and only when the picture fits: low positive results are often false.`},
   {h: 'Other mimics worth knowing', v: {img: 'img/ms_cord_mimic.jpg', dark: 1, cap: 'Long cord lesions that are not inflammation: infarct, copper deficiency, compression, fistula, tumour.', src: 'Cacciaguerra et al., Front Neurol 2022, CC BY 4.0'}, p: `| Mimic | Clue |
| Migraine | Small frontal spots, normal cord |
| Small vessel disease | Age, pressure, basal ganglia lacunes |
| Sarcoidosis | Facial palsy, enhancing meninges, chest CT |
| Susac syndrome | Confusion, deafness, vision; round lesions in mid callosum |
| B12 or copper deficiency | [[Dorsal columns::anat.html#cord/T6/gr+cu]] on both sides |
| CADASIL | Anterior temporal lesions, family history |
| Lupus, Sjögren, Behçet | Systemic signs; Behçet likes the brainstem |
| Functional disorder | Positive signs such as Hoover |

**Behçet disease** is more common in the Middle East and along the old Silk Road, so ask about mouth and genital ulcers.`, tool: {n: 'Try it: MS or a mimic?', d: 'Answer the seven "Spot the mimic" patients, then the cord and eye quiz.', h: 'ms.html#mimics'}}],
  k: ['Long cord lesion, both eyes, hiccups: AQP4.', 'Swollen discs, child, lesions that vanish: MOG.', 'Test AQP4 before MS drugs when the picture is atypical.', 'In our region, ask about ulcers: Behçet.'],
  x: [{q: 'Which antibody test method is preferred?', o: ['Cell-based assay', 'ELISA for all', 'Dipstick', 'Western blot'], a: 'Cell-based assay', w: 'It is more specific for both AQP4 and MOG.'}, {q: 'Recurrent mouth ulcers, genital ulcers and a brainstem lesion suggest', o: ['Behçet disease', 'MS', 'MOGAD', 'CADASIL'], a: 'Behçet disease', w: 'Neuro-Behçet favours the brainstem and basal ganglia.'}, {q: 'Which drug can worsen NMOSD?', o: ['Interferon beta', 'Rituximab', 'Tocilizumab', 'Eculizumab'], a: 'Interferon beta', w: 'The other three are used to treat NMOSD.'}]}]},

{n: 'Manage', d: 'Relapses, symptoms, long-term drugs.', l: [
 {t: 'Treating attacks and symptoms', m: 11, g: ['Treat a relapse safely', 'Know the step after steroids', 'Manage the common symptoms'],
  s: [
   {h: 'Does this relapse need treatment?', v: {f: 'ms-on', cap: 'Optic neuritis with visual loss: treatment speeds recovery.'}, p: `Treat if it **limits daily life**: vision, walking, hand use, balance. Mild tingling can be left alone.

First exclude infection (urine, chest) and look at glucose, blood pressure, mood history and pregnancy.`},
   {h: 'Steroids', v: {f: 'os-men', cap: 'Steroids close the leaky blood-brain barrier for a time.'}, p: `**Methylprednisolone 1 g IV daily for 3 to 5 days**, or the same by mouth: 500 mg to 1 g daily for 3 to 5 days works as well. A taper is not needed for a short course.

They **speed** recovery. They do **not** change how much is recovered in the end or the course of the disease. Low-dose oral prednisolone alone should not be used for optic neuritis: in the main trial it raised the rate of recurrence.

Side effects: insomnia, mood change, high glucose, stomach upset, rarely bone death of the hip.`, q: {q: 'What do steroids do for an MS relapse?', o: ['Speed recovery', 'Prevent the next relapse', 'Stop progression', 'Rebuild myelin'], a: 'Speed recovery', w: 'Disease-modifying drugs do the prevention.'}},
   {h: 'If they fail', v: {img: 'img/ms_cord_inflam.jpg', dark: 1, cap: 'A severe cord attack that does not respond to steroids: go to plasma exchange, and question the diagnosis.', src: 'Cacciaguerra et al., Front Neurol 2022, CC BY 4.0'}, p: `**Plasma exchange**, 5 to 7 sessions, for a severe attack without improvement. It works best within the first weeks. At the same time ask again: is this really MS? Send AQP4 and MOG antibodies **before** the exchange.`},
   {h: 'Symptoms you can treat', v: {hh: 5, cap: ''}, p: `| Symptom | First steps |
| Fatigue | Sleep, mood, thyroid, anaemia; exercise; energy planning |
| Spasticity | Stretching, baclofen or tizanidine; botulinum toxin if focal |
| Walking speed | Fampridine (not with seizures or kidney failure) |
| Bladder urgency | Check residual urine first; anticholinergic or mirabegron |
| Retention | Clean intermittent catheter |
| Nerve pain, neuralgia | Gabapentin, amitriptyline; carbamazepine for trigeminal neuralgia |
| Depression | Treat it; it is common and responds |

The plot shows why fampridine helps: with potassium channels blocked, the spike lasts longer and can cross a bare stretch.

! **Exercise is safe** and improves fatigue, mood and walking. Tell patients so; many have been told to rest.`}],
  k: ['Infection first, steroids second.', '1 g methylprednisolone for 3 to 5 days; oral works too.', 'Severe and not improving: plasma exchange and a second look at the diagnosis.', 'Exercise is treatment.'],
  x: [{q: 'Before giving steroids for a relapse, always check', o: ['Urine for infection', 'Oligoclonal bands', 'A new MRI in every case', 'Vitamin D'], a: 'Urine for infection', w: 'Infection causes pseudo-relapses and gets worse on steroids.'}, {q: 'Bladder urgency in MS. Before an anticholinergic, measure', o: ['Residual urine after voiding', 'Creatine kinase', 'PSA', 'Urine sodium'], a: 'Residual urine after voiding', w: 'If the bladder does not empty, the drug can cause retention.'}, {q: 'A severe attack does not improve after 5 days of steroids. Next', o: ['Plasma exchange', 'Double the steroids for a month', 'Interferon beta', 'Wait three months'], a: 'Plasma exchange', w: 'Best within weeks. Take antibody samples first.'}]},
 {t: 'Disease-modifying treatment and follow-up', m: 14, g: ['Compare the main drug groups', 'Match drug risks to monitoring', 'Plan treatment around pregnancy'],
  s: [
   {h: 'Treat early', v: {f: 'ms-new', cap: 'A silent new lesion. Waiting for symptoms means waiting for damage.'}, p: `Damage is lost early and does not come back. Two strategies:

- **Early high efficacy**: start with a strong drug. More and more centres prefer this, because registry studies link it to less disability later.
- **Escalation**: start with a safer, milder drug and change if there is activity.

Reasons to start strong: [[many::mri:case2/pv/0]] or enhancing lesions, cord or [[brainstem lesions::mri:case2/it/0]], severe or badly recovered attacks, early disability.`},
   {h: 'The drugs', v: {f: 'ms-dmt', cap: 'Four ways to stop lymphocytes: change them, kill them, slow them, or keep them out.'}, p: `| Group | Examples | How taken |
| Moderate | Interferon beta, glatiramer | Injection |
| | Dimethyl fumarate, teriflunomide | Tablets |
| | S1P modulators: fingolimod, siponimod, ozanimod, ponesimod | Tablets |
| High | Anti-CD20: ocrelizumab, ofatumumab, ublituximab | Every 6 months, or monthly at home |
| | Natalizumab | Every 4 to 6 weeks |
| | Cladribine | Short courses over 2 years |
| | Alemtuzumab, stem cell transplant | Selected severe cases |

**Primary progressive**: ocrelizumab. **Active secondary progressive**: siponimod or anti-CD20. **Secondary progressive without relapses**: tolebrutinib was approved in the European Union in June 2026; the US regulator had declined it in December 2025. Check your country.`},
   {h: 'Risks and checks', v: {f: 'hs', cap: 'Always compare new lesions with the old scans: an infection can hide among plaques.'}, p: `| Drug | Main risk | Check |
| Natalizumab | **PML** from JC virus; rebound on stopping | JC virus antibody every 6 months; MRI |
| Anti-CD20 | Infection, low antibodies, hepatitis B reactivation | Hepatitis B, immunoglobulins, vaccines first |
| S1P modulators | Slow pulse at first dose, macular oedema, herpes, rebound | ECG, eye exam, zoster immunity |
| Teriflunomide | Liver injury, birth defects | Liver tests, pregnancy test; washout |
| Dimethyl fumarate | Low lymphocytes, flushing | Blood count |
| Cladribine | Low lymphocytes, birth defects | Blood count, contraception |
| Alemtuzumab | Thyroid, platelets, kidney, stroke | Monthly blood and urine |

**PML** risk on natalizumab rises with three things: JC antibodies, more than two years of treatment, earlier immunosuppressants. It looks like slow new weakness, vision loss or personality change with a large lesion that has little swelling.

! Never simply stop fingolimod or natalizumab. The disease can **rebound**, sometimes severely. Plan the next drug first.`, q: {q: 'After 4 years on natalizumab, JC virus positive, a man becomes clumsy and slow over 5 weeks. A large new lesion does not enhance. Suspect', o: ['PML', 'A relapse', 'A stroke', 'Fatigue'], a: 'PML', w: 'Stop the drug, test CSF for JC virus. Relapses build in days and often enhance.'}},
   {h: 'Pregnancy', v: {f: 'ms-histo', cap: 'Pregnancy calms the attack on myelin, above all in the third trimester.'}, p: `Pregnancy is safe for most women with MS. Attacks **fall** in the third trimester and **rise** in the first three months after birth.

- **Safe through conception**: interferon beta, glatiramer.
- **Plan**: anti-CD20, often given some months before conception.
- **Avoid**: teriflunomide, cladribine, S1P modulators, alemtuzumab.
- Highly active disease on natalizumab: often continued to about week 30 to 34 with specialist care.

Epidural and vaginal delivery are fine. Breastfeeding is encouraged and may protect.`},
   {h: 'Follow-up', v: {f: 'ms-new', cap: 'Same scanner, same protocol, every year.'}, p: `Aim for **NEDA**: no relapses, no new MRI lesions, no worsening.

1. Baseline MRI before treatment, a new baseline at **3 to 6 months**, then every year.
2. Relapses, walking time, hand test, a short memory test.
3. Blood tests for the drug.
4. **Vaccines**: before treatment where possible. No live vaccines on immunosuppressants.
5. Stop smoking, correct vitamin D, treat blood pressure and mood.

A relapse, or two or more new lesions after the new baseline, means the drug is failing. Check that it is being taken, then change.`}],
  k: ['Early effective treatment prevents disability that cannot be recovered.', 'Natalizumab: JC virus. Anti-CD20: hepatitis B and immunoglobulins. S1P: heart, eye, rebound.', 'Interferon and glatiramer are safe through conception; teriflunomide and cladribine are not.', 'New baseline at 3 to 6 months, then yearly MRI.'],
  x: [{q: 'Screen for this before ocrelizumab', o: ['Hepatitis B', 'JC virus only', 'Macular oedema', 'Slow heart rate'], a: 'Hepatitis B', w: 'B cell depletion can reactivate it with fatal hepatitis.'}, {q: 'Which drug needs an ECG and first-dose heart monitoring in some patients?', o: ['Fingolimod', 'Glatiramer', 'Ofatumumab', 'Teriflunomide'], a: 'Fingolimod', w: 'S1P receptors on the heart slow the pulse with the first dose.'}, {q: 'A woman wants to conceive in two months. Which drug must be washed out?', o: ['Teriflunomide', 'Glatiramer', 'Interferon beta', 'None'], a: 'Teriflunomide', w: 'It stays in the body for up to two years. Cholestyramine clears it in 11 days.'}, {q: 'Relapses are most likely', o: ['In the first three months after birth', 'In the third trimester', 'During labour', 'In the second trimester'], a: 'In the first three months after birth', w: 'Plan early MRI or an early restart of treatment in active disease.'}],
  r: [['ECTRIMS/EAN guideline on treatment of MS', 'https://doi.org/10.1177/1352458517751049'], ['BTK inhibitors in MS, review 2026', 'https://link.springer.com/article/10.1007/s40265-026-02324-y'], ['Saudi Council of Health Insurance: MS indication', 'https://www.chi.gov.sa/Style%20Library/IDF_Branding/Indication/294%20-%20Multiple%20Sclerosis_Updated%20Indication_Ed.11.pdf']]}]}
]};
