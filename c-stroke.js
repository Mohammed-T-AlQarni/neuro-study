/* Course: stroke. Treatment lectures follow the AHA/ASA guidelines: ischaemic stroke 2026, intracerebral haemorrhage 2022, subarachnoid haemorrhage 2023. */
(window.COURSES = window.COURSES || {}).stroke = {n: 'Stroke', short: 'Stroke', lead: 'Understand it, find it, treat it. Nine lectures from the first minute to going home, with real scans in every one.',
note: 'Treatment follows the AHA/ASA guidelines: acute ischaemic stroke (2026), intracerebral haemorrhage (2026) and aneurysmal subarachnoid haemorrhage (2023). This is study material. Your hospital protocol and a senior doctor decide for a real patient.',
units: [
{n: 'Understand', d: 'What a stroke is and why it happens.', l: [
 {t: 'What a stroke is', m: 11, g: ['Define stroke and TIA and name the main types', 'Explain core and penumbra', 'Say why minutes matter'],
  s: [
   {h: 'Sudden loss of function from a vessel', v: {f: 'mca-dense', cap: 'A bright line in the left middle cerebral artery on plain CT: this is the clot itself.'}, p: `A **stroke** is sudden loss of brain function because a blood vessel blocks or bursts.

| Type | Share | What happens |
| Ischaemic | Most, about 85% in Western data | An artery blocks |
| Intracerebral haemorrhage | About 10% | A small artery bursts inside the brain |
| Subarachnoid haemorrhage | About 5% | An aneurysm bursts on the surface |

In many Asian and Middle Eastern countries haemorrhage takes a larger share. The bedside cannot separate them reliably. **Only a scan can.**`},
   {h: 'TIA is a warning, not a small event', v: {f: 'dwi-adc-flair', cap: 'A few minutes of symptoms can hide this: a small new infarct, bright on diffusion MRI (A).'}, p: `A **transient ischaemic attack** is a brief episode of dysfunction from ischaemia **without infarction** on imaging. Most last under an hour. If the MRI shows an infarct, it was a stroke, however short.

The risk of a full stroke is highest in the **first 48 hours**. **ABCD2** gives a rough score: Age 60 or over (1), Blood pressure 140/90 or over (1), Clinical: weakness (2) or speech only (1), Duration 60 minutes or more (2) or 10 to 59 (1), Diabetes (1). A score of **4 or more** is high risk, but a tight carotid or atrial fibrillation is high risk at any score.`, q: {q: 'A man had 15 minutes of right arm weakness this morning and is now normal. What is right?', o: ['Same-day assessment with vessel imaging', 'Reassure and review in a month', 'Start warfarin', 'Nothing, because it resolved'], a: 'Same-day assessment with vessel imaging', w: 'The danger is in the next two days, and a cause such as carotid stenosis can be treated.'}},
   {h: 'Core and penumbra', v: {f: 'ctp', cap: 'Purple: tissue already lost. Green: tissue at risk. The difference, 80 mL, can still be saved.'}, p: `When an artery blocks, flow falls most in the centre and least at the edge.

- **Core**: under about 10 mL per 100 g each minute. Cells die within minutes.
- **Penumbra**: about 10 to 20 mL. Cells are silent but alive, fed by **collaterals**.

Time turns penumbra into core. In a large vessel stroke about **1.9 million neurons** die each minute on average. The speed differs a lot between people, because collaterals differ. That is why some patients can still be helped at 20 hours.`},
   {h: 'Inside a dying neuron', v: {hh: 6, cap: ''}, p: `1. No oxygen, no ATP.
2. The sodium-potassium pump stops. Potassium leaks out, sodium and water enter.
3. The cell swells: **cytotoxic oedema**. Diffusion MRI turns bright within minutes.
4. Glutamate floods out and calcium pours in: **excitotoxicity**.
5. Over hours the blood-brain barrier leaks: **vasogenic oedema**, peaking at about **day 3 to 5**.

The plot shows step 2: with high potassium outside, a neuron cannot fire. That is the penumbra: silent, not yet dead.`}],
  k: ['Blocked or burst: only a scan can tell.', 'TIA means no infarct on imaging; the danger is the next 48 hours.', 'Treatment saves penumbra, not core.', 'Swelling peaks at day 3 to 5.'],
  x: [{q: 'What defines a TIA today?', o: ['No infarct on imaging', 'Symptoms under 24 hours', 'Symptoms under 10 minutes', 'A normal CT'], a: 'No infarct on imaging', w: 'The definition is tissue-based. A plain CT is not enough to exclude a small infarct.'}, {q: 'Diffusion MRI is bright in the first hour because of', o: ['Cytotoxic oedema', 'Vasogenic oedema', 'Haemorrhage', 'Gliosis'], a: 'Cytotoxic oedema', w: 'Water trapped inside swollen cells cannot diffuse freely.'}, {q: 'A patient with a malignant MCA infarct is most at risk of dangerous swelling on', o: ['Day 3', 'Hour 1', 'Day 14', 'Day 30'], a: 'Day 3', w: 'Swelling peaks around day 3 to 5, though malignant infarcts can worsen within 48 hours.'}],
  r: [['AHA/ASA 2026 guideline for early management of acute ischaemic stroke', 'https://doi.org/10.1161/STR.0000000000000513']]},
 {t: 'Causes of ischaemic stroke', m: 11, g: ['List the five TOAST groups', 'Guess the cause from the scan pattern', 'Order the right tests'],
  s: [
   {h: 'Five groups', v: {f: 'af-ecg', cap: 'Atrial fibrillation: irregular beats (black arrows) and no P waves (blue arrows).'}, p: `| TOAST group | Typical story |
| Large artery atherosclerosis | Carotid or intracranial narrowing over 50%, earlier TIAs in the same territory |
| Cardioembolism | Atrial fibrillation, recent heart attack, valve disease; sudden and maximal at onset |
| Small vessel disease | Lacune under 15 mm; hypertension, diabetes |
| Other known cause | Dissection, vasculitis, clotting disorder, sickle cell disease |
| Undetermined | Nothing found, or two causes, or tests incomplete |

The cause decides the prevention. Everyone gets the same emergency care; nobody gets the same discharge plan.`},
   {h: 'Read the pattern', v: {f: 'wake', cap: 'A deep right-sided infarct (a) with a much larger area short of blood (c): one blocked trunk.'}, p: `- **Wedge reaching the cortex**: embolus from the heart or carotid.
- **Several territories at once**: the heart, or a clotting problem such as cancer.
- **One small deep hole**: small vessel disease.
- **A chain between two territories**: watershed, look at the carotid and the blood pressure.`, q: {q: 'MRI shows three fresh infarcts: left frontal, right occipital, right cerebellar. The likely source is', o: ['The heart', 'The left carotid', 'Small vessel disease', 'The basilar artery'], a: 'The heart', w: 'Different territories on both sides and front and back need a source upstream of all of them.'}},
   {h: 'The young patient', v: {img: 'img/gray516.png', cap: 'The arteries at the base of the brain.', src: 'Gray\'s Anatomy (1918), Fig. 516. Public domain'}, p: `Under about 50, think wider:

- **Dissection**: neck pain, Horner syndrome, minor trauma.
- **Patent foramen ovale**, especially with a venous clot.
- **Sickle cell disease**: exchange transfusion is the emergency treatment.
- **Antiphospholipid syndrome**: miscarriages, clots.
- **Venous sinus thrombosis**: after childbirth, on oral contraceptives.
- Drugs: cocaine, amphetamines.
- Vasculitis, moyamoya, genetic disease such as CADASIL.`},
   {h: 'The work-up', v: {f: 'cta-lvo', cap: 'CT angiography with the vessels of the left MCA missing (shaded).'}, p: `Every patient:

- CT or MRI brain, and **vessel imaging** of neck and head.
- ECG, then **heart rhythm monitoring** for at least 24 hours; longer if no cause is found.
- Echocardiogram in most.
- Glucose, HbA1c, lipids, blood count, clotting, kidney function.

A young patient or an unexplained stroke: antiphospholipid antibodies, a bubble echo for a foramen ovale, sickle screen where relevant, and vasculitis tests if the story fits.`, tool: {n: 'Try it: read eight real scans', d: 'For each patient choose the artery and the side, then compare with the recorded cause.', h: 'stroke.html#scans'}}],
  k: ['Large artery, heart, small vessel, other, unknown.', 'Several territories: the heart.', 'Neck pain with Horner: dissection.', 'Look for atrial fibrillation for longer than one ECG.'],
  x: [{q: 'A 34-year-old has neck pain, a small left pupil and a left MCA stroke. The cause is most likely', o: ['Carotid dissection', 'Atrial fibrillation', 'Small vessel disease', 'Migraine'], a: 'Carotid dissection', w: 'Horner syndrome with neck pain on the side of the stroke.'}, {q: 'A 10 mm infarct in the internal capsule in a hypertensive man of 70. The group is', o: ['Small vessel disease', 'Cardioembolism', 'Large artery', 'Dissection'], a: 'Small vessel disease', w: 'A classic lacune.'}, {q: 'Which finding best supports large artery atherosclerosis?', o: ['Two earlier TIAs in the same territory', 'Infarcts on both sides', 'A lacune in the pons', 'Age 25'], a: 'Two earlier TIAs in the same territory', w: 'Repeated events in one territory point to a local narrowing.'}]}]},

{n: 'Diagnose', d: 'History, examination, localisation and scans.', l: [
 {t: 'The first ten minutes: history and examination', m: 13, g: ['Ask the five questions that change treatment', 'Score the NIHSS and know what it misses', 'Spot the mimics'],
  s: [
   {h: 'Before the hospital', v: {img: 'img/stroke_card.webp', dark: 1, cap: 'A large left MCA infarct on diffusion MRI, from a real patient.', src: 'Stroke Outcome Optimization Project, OpenNeuro ds004889, CC0'}, p: `**BE FAST**: Balance, Eyes, Face, Arm, Speech, Time. A stroke call should alert the team before the patient arrives. Every step then runs in parallel: glucose, blood pressure, IV line, weight, NIHSS, CT.`},
   {h: 'Five questions', v: {img: 'img/gray517.png', cap: 'As you listen, place each symptom on this map.', src: 'Gray\'s Anatomy (1918), Fig. 517. Public domain'}, p: `1. **When were you last known well?** Not when it was found. A patient who wakes with a deficit was last well at bedtime.
2. **Did it start suddenly?** Sudden and maximal fits stroke. Spreading over 20 minutes fits migraine.
3. **What exactly was lost?** Strokes take function away. Tingling, flashing lights and jerking add something, which suggests migraine or seizure.
4. **Do you take a blood thinner?** Which one, and when was the last dose?
5. **Any recent bleeding, surgery, head injury or earlier brain haemorrhage?**

Ask how they lived before: this is the **modified Rankin Scale** (0 no symptoms, 1 minor symptoms, 2 slight disability, 3 needs some help, 4 needs much help, 5 bedbound, 6 dead).`, q: {q: 'She went to bed well at 23:00 and woke at 07:00 with a weak arm. It is now 08:00. Last known well is', o: ['23:00', '07:00', '08:00', 'Unknown, so no treatment is possible'], a: '23:00', w: 'That is 9 hours. She may still qualify through MRI or perfusion imaging, so do not stop here.'}},
   {h: 'The NIHSS', v: {tool: {n: 'NIHSS calculator', h: 'stroke.html#exam', d: 'Open Exam lab, choose NIHSS and score a patient with global aphasia and right hemiplegia.'}, shot: 'shot-exam', cap: 'The exam lab on this site scores the NIHSS as you go.'}, p: `Eleven items, 0 to 42. It takes about five minutes.

| Score | Rough meaning |
| 0 to 4 | Minor |
| 5 to 15 | Moderate |
| 16 to 20 | Moderate to severe |
| 21 and over | Severe |

It leans toward the **left** hemisphere, because language earns points. It **misses the back of the brain**: a patient with a cerebellar stroke can score 0 and be unable to walk. So always **sit the patient up and watch them walk** if it is safe.

! A low score can still be disabling. Aphasia in a teacher or a weak hand in a surgeon deserves treatment.`, tool: {n: 'Try it: score a patient', d: 'In Exam lab choose NIHSS. Score global aphasia with right face, arm and leg paralysis.', h: 'stroke.html#exam'}},
   {h: 'Glucose, then mimics', v: {f: 'eeg-fspike', cap: 'Focal spikes on EEG. A seizure can leave a limb weak for hours (Todd paresis).'}, p: `Check **glucose** first: under 60 mg/dL (3.3 mmol/L) can copy any stroke, and you can fix it in minutes.

| Mimic | Clue |
| Seizure | Jerking, bitten tongue, confusion that clears |
| Migraine aura | Spreads over minutes, positive symptoms |
| Low glucose | Diabetes treatment, sweating |
| Functional weakness | Hoover sign, effort varies |
| Sepsis, metabolic | An old deficit comes back during illness |
| Bell palsy | Forehead weak too |

Thrombolysis given to a mimic by mistake causes brain bleeding in about 0.5%. Do not lose an hour chasing certainty.`}],
  k: ['Time starts at last known well.', 'Glucose is the only blood test you must see before thrombolysis in most patients.', 'NIHSS misses posterior strokes: test gait.', 'Strokes subtract; migraine and seizures add.'],
  x: [{q: 'NIHSS is 1, but the patient cannot sit without falling to the left. The worry is', o: ['A cerebellar stroke', 'A functional disorder', 'A lacune in the capsule', 'Nothing serious'], a: 'A cerebellar stroke', w: 'Truncal ataxia is not scored. Swelling in the posterior fossa can kill.'}, {q: 'Symptoms that march from hand to face over 20 minutes with tingling suggest', o: ['Migraine aura', 'Embolic stroke', 'Lacunar stroke', 'Subdural haematoma'], a: 'Migraine aura', w: 'Slow spread and positive symptoms. A seizure marches too, but within seconds to a couple of minutes.'}, {q: 'Which test must be back before thrombolysis in a patient with no bleeding history and no anticoagulant?', o: ['Glucose', 'INR', 'Platelets', 'Troponin'], a: 'Glucose', w: 'Waiting for the others delays treatment without benefit unless you suspect a problem.'}]},
 {t: 'Localise I: the front of the brain', m: 12, g: ['Separate cortical from deep strokes', 'Recognise ACA, MCA and carotid patterns', 'Use lacunar syndromes'],
  s: [
   {h: 'One question first: cortex or deep?', v: {ctx: ['Precentral', 'Postcentral', 'Pars Opercularis', 'Superior Temporal', 'Inferior Parietal'], c: '#ff6f61', side: 'L'}, p: `Look for **cortical signs**: aphasia, neglect, gaze deviation, visual field loss, cortical sensory loss.

- **Present** with weakness: a large vessel may be blocked. Call the thrombectomy team.
- **Absent** with dense weakness: a deep small vessel stroke.`},
   {h: 'Middle cerebral artery', v: {f: 'evt', cap: 'Sudden right hemiplegia and aphasia: the left MCA trunk is blocked (b, c) and open again after thrombectomy (d).'}, p: `| Site | Picture |
| Trunk (M1) | Face, arm and leg weak, field loss, eyes toward the lesion, aphasia or neglect |
| Upper division | Face and arm weak, Broca aphasia |
| Lower division | Wernicke aphasia or neglect, field loss, little weakness |

! A lower division stroke on the left looks like **confusion**. The patient talks fluently and makes no sense. Ask them to repeat a sentence before you write "delirium".`, q: {q: 'Fluent nonsense speech, right visual field loss, normal strength. The blocked vessel is', o: ['Left MCA, lower division', 'Left MCA, upper division', 'Left ACA', 'Left lenticulostriate'], a: 'Left MCA, lower division', w: 'Wernicke area and the optic radiation, with the motor strip spared.'}},
   {h: 'Anterior cerebral and carotid', v: {img: 'img/gray518.png', cap: 'The anterior cerebral artery (blue) covers the leg area on the inner surface.', src: 'Gray\'s Anatomy (1918), Fig. 518. Public domain'}, p: `**ACA**: leg weaker than arm, loss of drive (abulia), incontinence, grasp reflex.

**Internal carotid**: the MCA picture, sometimes with ACA. A warning sign is **amaurosis fugax**: a curtain over one eye for minutes. The eye is on the side of the carotid; the weak limbs are on the other side.`},
   {h: 'Lacunar syndromes', v: {path: 'cst', i: 1}, p: `| Syndrome | Site |
| Pure motor | Posterior limb of the capsule, or pons |
| Pure sensory | Thalamus |
| Sensorimotor | Thalamus and capsule |
| Ataxic hemiparesis | Pons, capsule |
| Dysarthria, clumsy hand | Pons, genu of the capsule |

None has cortical signs. Small does not mean harmless: many worsen over the first two days.`, tool: {n: 'Try it: solve four cases', d: 'Cases 1 to 4. Take the history, examine, then make the call.', h: 'stroke.html#cases'}}],
  k: ['Cortical signs plus weakness: think large vessel, act fast.', 'Fluent nonsense is Wernicke aphasia, not delirium.', 'Eye and opposite limbs: carotid.', 'Equal face, arm and leg with no cortical signs: lacune.'],
  x: [{q: 'Left neglect, left face and arm weakness, eyes turned right. The occlusion is likely in the', o: ['Right MCA', 'Left MCA', 'Right PCA', 'Basilar artery'], a: 'Right MCA', w: 'Eyes look toward the hemisphere that is damaged.'}, {q: 'Transient blindness of the right eye last week, now left arm weakness. Image first the', o: ['Right carotid', 'Left carotid', 'Vertebral arteries', 'Heart only'], a: 'Right carotid', w: 'Same-side eye, opposite-side limbs.'}, {q: 'Numbness of the whole right side with nothing else. The lesion is in the', o: ['Left thalamus', 'Left motor cortex', 'Right thalamus', 'Left cerebellum'], a: 'Left thalamus', w: 'Pure sensory lacunar syndrome.'}]},
 {t: 'Localise II: the back of the brain', m: 12, g: ['Recognise the posterior circulation signs', 'Diagnose Wallenberg and basilar syndromes', 'Avoid missing a cerebellar stroke'],
  s: [
   {h: 'The posterior signs', v: {g: 'stem'}, p: `The **five Ds**: dizziness, diplopia, dysarthria, dysphagia, dystaxia. One alone, such as dizziness, is rarely a stroke. **Two together** often are.

The signature is the **crossed sign**: a cranial nerve on one side, limbs on the other.`},
   {h: 'Lateral medulla: Wallenberg', v: {bs: [33, ['Sp5', 'Amb', 'icp', 'MVe']]}, p: `| Same side | Opposite side |
| Face: pain and temperature lost | Body: pain and temperature lost |
| Horner syndrome | |
| Limb ataxia | |
| Hoarse voice, choking | |

Plus vertigo, vomiting and hiccups. **No weakness.** The NIHSS can be 2 or 3. The danger is **aspiration**: keep nil by mouth until swallowing is tested.`, q: {q: 'Which finding does NOT fit a lateral medullary stroke?', o: ['Weak arm and leg', 'Horner syndrome', 'Hiccups', 'Hoarse voice'], a: 'Weak arm and leg', w: 'The pyramid lies in the medial medulla.'}},
   {h: 'Basilar occlusion', v: {f: 'basilar-evt', cap: 'The basilar artery stops halfway (a), the catheter reaches the clot (b), and flow returns (c).'}, p: `Often stutters for hours or days: vertigo, double vision, slurred speech, then weakness of **both** sides and falling consciousness.

- **Locked-in**: awake, only blinking and vertical gaze left.
- **Top of the basilar**: sleepiness, vertical gaze palsy, field loss, hallucinations.

Untreated, most patients die or stay severely disabled. A "coma of unknown cause" needs **CT angiography**.`},
   {h: 'Posterior cerebral artery', v: {path: 'opt'}, p: `Opposite **homonymous hemianopia**, often with central vision spared. The patient may only say "my glasses are bad" or have crashed the car on one side.

On the left, add reading loss (alexia without agraphia). On both sides, cortical blindness that the patient may deny (Anton syndrome). If the thalamus is involved, numbness too.`},
   {h: 'Cerebellum', v: {img: 'img/an/sag.jpg', cap: 'The cerebellum and brainstem share a tight space.', src: 'John A. Beal, CC BY 2.5'}, p: `Vertigo, vomiting, headache, cannot walk. Limb signs may be mild. Use **HINTS** in continuous vertigo, and remember that an early CT is usually normal.

Swelling can block the fourth ventricle and press on the brainstem at day 2 to 4. A drowsy patient after a cerebellar stroke needs a **neurosurgeon now**, for drainage or decompression.`, tool: {n: 'Try it: brainstem syndromes', d: 'Switch to "Blood supply", tap a zone and predict the signs before you read them.', h: 'stroke.html#brainstem'}}],
  k: ['Crossed signs mean brainstem.', 'Wallenberg: no weakness, but a dangerous swallow.', 'Unexplained coma: image the basilar artery.', 'Cannot walk plus vomiting: cerebellum until proved otherwise.'],
  x: [{q: 'Right third nerve palsy with left hemiparesis is', o: ['Weber syndrome', 'Wallenberg syndrome', 'Locked-in syndrome', 'Lateral pontine syndrome'], a: 'Weber syndrome', w: 'Ventral midbrain on the right.'}, {q: 'A patient with vertigo has facial palsy and new deafness on the same side. Which artery?', o: ['AICA', 'PICA', 'SCA', 'PCA'], a: 'AICA', w: 'It feeds the lateral pons and the inner ear.'}, {q: 'Two days after a cerebellar infarct the patient is drowsy. The next step is', o: ['Urgent CT and neurosurgical review', 'Meclizine', 'Repeat HINTS', 'Start warfarin'], a: 'Urgent CT and neurosurgical review', w: 'Posterior fossa swelling with hydrocephalus is treatable and rapidly fatal.'}]},
 {t: 'Reading stroke scans', m: 14, g: ['Read a CT in a fixed order', 'Score ASPECTS', 'Choose between CT angiography, perfusion and MRI'],
  s: [
   {h: 'Plain CT: is there blood?', v: {f: 'ich', cap: 'Fresh blood is bright. This is a haemorrhage in the left basal ganglia.'}, p: `CT answers one question fast: **haemorrhage or not**. It is enough, with the clinical picture, to start thrombolysis.

Read it in the same order every time: **blood** (bright), **big vessels** (a dense artery), **brain** (loss of grey-white difference), **ventricles and midline**, **bone**.`},
   {h: 'Early signs of infarction', v: {f: 'aspects', cap: 'ASPECTS: ten regions of the MCA territory on two slices.'}, p: `- **Dense artery sign**: the clot itself.
- **Insular ribbon** lost.
- **Lentiform nucleus** blurred.
- Sulci effaced.

**ASPECTS** starts at 10 and loses one point for each region that looks dark or swollen. Ten is normal. Low means a large core. The regions: caudate, lentiform, internal capsule, insula, and M1 to M6.`, q: {q: 'The insula, lentiform nucleus and M2 look dark. ASPECTS is', o: ['7', '3', '8', '10'], a: '7', w: 'Ten minus three regions.'}},
   {h: 'CT angiography: is a large vessel blocked?', v: {f: 'cta-lvo', cap: 'Vessels on the left side of the brain are missing.'}, p: `Do it in everyone who might need thrombectomy, straight after the plain CT. Do not wait for the creatinine. Do not delay thrombolysis for it.

Look at the carotid ends, M1, M2 and the basilar artery. Then look at **collaterals**: good filling beyond the clot buys time.`},
   {h: 'Perfusion', v: {f: 'core', cap: 'Dense left MCA (a). Blood flow (b), volume (c) and transit time (d) match: the tissue is lost and there is little to save.'}, p: `| Map | In core | In penumbra |
| Cerebral blood flow | Very low | Low |
| Cerebral blood volume | Low | Normal or raised |
| Time to maximum | Long | Long |

**Mismatch** means the slow area is much larger than the dead area. It selects patients in late time windows. Compare this scan with the one in lecture 1: same artery, opposite decision.`},
   {h: 'MRI', v: {f: 'wake', cap: 'Wake-up stroke: small infarct on diffusion (a), large delay on perfusion (c).'}, p: `| Sequence | Use |
| DWI | Bright within minutes: the most sensitive test |
| ADC | Dark: confirms the DWI is new. Returns to normal at about 7 to 10 days |
| FLAIR | Turns bright after about 4.5 hours |
| SWI or T2* | Blood, clot, microbleeds |

**DWI bright, FLAIR normal** means the stroke is probably under 4.5 hours old. This lets you treat a wake-up stroke.

DWI can be negative in the first day of a small brainstem stroke. Trust the examination.`, tool: {n: 'Try it: DWI and ADC side by side', d: 'Open patient 1, switch between DWI and ADC, then reveal the outline.', h: 'stroke.html#scans'}},
   {h: 'Veins', v: {f: 'cvt', cap: 'Bright clot in the sagittal sinus (a), and an empty triangle after contrast (b): the empty delta sign.'}, p: `If a haemorrhage or oedema crosses arterial borders, sits near the midline at the top, or affects both thalami, ask for **CT or MR venography**. The treatment is **heparin**, then an oral anticoagulant, even if there is some haemorrhage.`}],
  k: ['CT first: blood or no blood.', 'ASPECTS 10 is normal; each region costs one.', 'CT angiography for anyone who might need thrombectomy.', 'DWI bright with normal FLAIR: likely under 4.5 hours.'],
  x: [{q: 'A new infarct on MRI is', o: ['Bright on DWI, dark on ADC', 'Bright on DWI, bright on ADC', 'Dark on DWI, bright on ADC', 'Dark on both'], a: 'Bright on DWI, dark on ADC', w: 'Bright on both is T2 shine-through from an older lesion.'}, {q: 'Plain CT is normal one hour after sudden aphasia and weakness. This means', o: ['Nothing against stroke; treat if eligible', 'It is not a stroke', 'Repeat in 24 hours before treating', 'MRI is required first'], a: 'Nothing against stroke; treat if eligible', w: 'Early CT is often normal. Its job is to exclude blood.'}, {q: 'On perfusion, a large area with long transit time and normal blood volume is', o: ['Penumbra', 'Core', 'Old scar', 'Haemorrhage'], a: 'Penumbra', w: 'Vessels dilate to hold volume while flow is slow: the tissue is alive.'}],
  r: [['Al-Salahat et al. Imaging in acute ischaemic stroke: a practical review (open access)', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12722380/']]}]},

{n: 'Manage', d: 'Acute treatment, haemorrhage, prevention.', l: [
 {t: 'Treating acute ischaemic stroke', m: 15, g: ['Decide on thrombolysis', 'Decide on thrombectomy', 'Set blood pressure and glucose targets'],
  s: [
   {h: 'The order of work', v: {f: 'mca-dense', cap: 'No blood, dense artery: this patient needs both treatments now.'}, p: `1. Airway, breathing, circulation. Oxygen **only if saturation is 94% or lower**.
2. Glucose: treat if under 60 mg/dL.
3. NIHSS and last known well.
4. CT, with CT angiography.
5. No blood and disabling symptoms within 4.5 hours: **thrombolysis**, on the CT table.
6. Large vessel blocked: **thrombectomy**. Do not wait to see if the drug works.`},
   {h: 'Thrombolysis', v: {f: 'wake', cap: 'Unknown onset, small core, large area at risk: imaging can open the time window.'}, p: `For **disabling** deficits within **4.5 hours**, give one of:

- **Tenecteplase** 0.25 mg/kg, maximum 25 mg, a single bolus.
- **Alteplase** 0.9 mg/kg, maximum 90 mg: 10% as a bolus, the rest over 60 minutes.

The 2026 guideline gives both the strongest recommendation.

**Later than 4.5 hours or wake-up:** thrombolysis can be considered if MRI shows DWI-FLAIR mismatch, or if perfusion shows salvageable tissue at 4.5 to 9 hours or within 9 hours of the midpoint of sleep.

**Mild and not disabling:** thrombolysis has shown no benefit. Give dual antiplatelet therapy.`, d: `**Main reasons not to give it:** blood on CT, a large clear dark area on CT, active internal bleeding, earlier intracranial haemorrhage (individual decision), severe head injury or brain surgery recently, infective endocarditis, aortic dissection, platelets under 100,000, INR above 1.7, or full-dose anticoagulant with recent intake. The 2026 guideline sorts these into absolute, relative and "benefit usually exceeds risk", so check the table rather than your memory.`, q: {q: 'A teacher has isolated aphasia, NIHSS 3, onset 2 hours ago, no blood on CT. Do you thrombolyse?', o: ['Yes, the deficit is disabling', 'No, the score is too low', 'No, wait for MRI', 'Only if it worsens'], a: 'Yes, the deficit is disabling', w: 'The decision rests on disability, not on the number.'}},
   {h: 'Thrombectomy', v: {f: 'evt', cap: 'Blocked M1 (c) and reopened (d). The patient had right hemiplegia and aphasia.'}, p: `A catheter pulls out the clot. It is one of the most effective treatments in medicine: roughly one extra independent patient for every **three to seven** treated in the early trials.

| Occlusion | Window | Main criteria (2026) |
| Carotid end or M1 | 0 to 6 h | NIHSS 6 or more, ASPECTS 3 to 10, independent before |
| Carotid end or M1 | 6 to 24 h | NIHSS 6 or more; ASPECTS 6 or more, and selected patients under 80 with 3 to 5 |
| Basilar | 0 to 24 h | NIHSS 10 or more, limited damage on CT |
| Main proximal M2 | 0 to 6 h | Reasonable; benefit less certain |

**A large core is no longer an automatic no.** Give thrombolysis first if eligible; the two work together.`},
   {h: 'Blood pressure', v: {f: 'decomp', cap: 'A swollen left hemisphere (A). Part of the skull is removed to give it room (B, C).'}, p: `| Situation | Target |
| Before thrombolysis | Under 185/110 |
| For 24 hours after | Under 180/105 |
| Before, during and 24 h after thrombectomy | At or below 185/110, then 180/105 |
| No reperfusion treatment | Leave it, unless 220/120 or higher |

Pushing systolic pressure **below 140 after a successful thrombectomy causes harm**. The penumbra lives on pressure.

**Glucose**: aim for 140 to 180 mg/dL. Tight control (80 to 130) does not help and causes low sugars.`},
   {h: 'The first two days', v: {f: 'decomp', cap: 'Decompressive hemicraniectomy after a malignant MCA infarct.'}, p: `- **Swallow test** before any food, drink or tablet.
- **Aspirin** within 48 hours; wait 24 hours after thrombolysis and repeat the CT first.
- **Leg compression devices** if immobile, to prevent clots.
- Treat fever, look for infection, move early but not intensively in the first 24 hours.
- **Watch for swelling.** At **60 or under** with a large MCA infarct and worsening within 48 hours, **hemicraniectomy** saves lives and improves function. Over 60 it saves lives, often with severe disability, so the talk with the family matters.
- Sudden headache, vomiting or worse deficit after thrombolysis: stop the drug, **CT now**.`, q: {q: 'After successful thrombectomy the BP is 165/85. You should', o: ['Leave it', 'Lower it to 120', 'Lower it to 135', 'Raise it to 200'], a: 'Leave it', w: 'It is under 180/105. Aggressive lowering after reopening worsened outcome in trials.'}}],
  k: ['Disabling, under 4.5 hours, no blood: tenecteplase or alteplase.', 'Large vessel: thrombectomy up to 24 hours in selected patients, large cores included.', 'Under 185/110 before, under 180/105 after; not below 140 after thrombectomy.', 'No food before the swallow test.'],
  x: [{q: 'Dose of tenecteplase in stroke', o: ['0.25 mg/kg, maximum 25 mg', '0.9 mg/kg, maximum 90 mg', '0.4 mg/kg, maximum 40 mg', '0.5 mg/kg, no maximum'], a: '0.25 mg/kg, maximum 25 mg', w: '0.9 mg/kg is alteplase. The 0.4 mg/kg dose caused more bleeding.'}, {q: 'BP is 200/115 and the patient is eligible for thrombolysis. Do this', o: ['Lower to under 185/110, then treat', 'Treat at once', 'Refuse treatment', 'Lower to 130/80, then treat'], a: 'Lower to under 185/110, then treat', w: 'Labetalol or nicardipine are usual choices. Treat as soon as it is reached.'}, {q: 'M1 occlusion, NIHSS 18, last well 14 hours ago, ASPECTS 8, independent before. Best treatment', o: ['Thrombectomy', 'Aspirin only', 'Alteplase only', 'Heparin'], a: 'Thrombectomy', w: 'She is within the 6 to 24 hour window with a small core.'}, {q: 'No reperfusion treatment was given. BP is 195/100. You', o: ['Leave it for now', 'Give IV labetalol', 'Aim for 140', 'Start three oral drugs'], a: 'Leave it for now', w: 'Below 220/120 without another urgent reason, treatment in the first 48 to 72 hours does not help.'}],
  r: [['AHA/ASA 2026 guideline', 'https://doi.org/10.1161/STR.0000000000000513'], ['AHA: top things to know, 2026', 'https://professional.heart.org/en/science-news/2026-guideline-for-the-early-management-of-patients-with-acute-ischemic-stroke/top-things-to-know']]},
 {t: 'Brain haemorrhage', m: 14, g: ['Guess the cause of a haemorrhage from its site', 'Give the first-hour bundle for intracerebral haemorrhage', 'Diagnose and treat subarachnoid haemorrhage'],
  s: [
   {h: 'Site tells cause', v: {f: 'ich', cap: 'Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.'}, p: `| Site | Usual cause |
| Putamen, thalamus, pons, cerebellum | High blood pressure |
| Lobar, older patient | Cerebral amyloid angiopathy |
| Lobar, young patient | Arteriovenous malformation, cavernoma, drugs |
| Near the sagittal sinus, both sides | Venous thrombosis |
| Around the Sylvian fissure | Middle cerebral aneurysm |

Young, lobar, or no hypertension: do **CT angiography and later MRI**.`},
   {h: 'It grows', v: {f: 'ich-grow', cap: 'The same patient: 118 mL on arrival (A), 160 mL three hours later (D).'}, p: `Up to a third of haemorrhages grow in the first hours, and growth is what kills. Warning signs: early arrival, anticoagulants, large volume, and a **spot sign** (contrast leaking into the clot).

Estimate volume in seconds: **ABC/2**, length times width times height in centimetres, divided by two. Over 30 mL is large; over 60 mL with coma has a very poor outlook.`},
   {h: 'The first-hour bundle', v: {f: 'ich-signs', cap: 'Signs on CT that a haemorrhage may grow. A is the spot sign.'}, p: `1. **Blood pressure.** If systolic is 140 to 220, bring it to **130 to 140** (guideline of December 2026). Give the first drug within an hour of arrival and reach the target within 30 to 60 minutes, smoothly. **Not below 130.**
2. **Reverse anticoagulants.** Warfarin: prothrombin complex concentrate and vitamin K. Dabigatran: idarucizumab. Factor Xa inhibitors: prothrombin complex concentrate. Andexanet alfa left the US market in December 2025.
3. **Glucose and temperature** control.
4. **Stroke unit or intensive care.**
5. **Surgeon** for the cerebellum: worsening, brainstem pressure, hydrocephalus, or 15 mL and more.

Platelet transfusion for patients on aspirin is harmful unless they need emergency surgery.

! Do not limit care or make a final prognosis on day one. Early pessimism becomes self-fulfilling. Give full care for at least the first full day or two.`, q: {q: 'ICH, BP 190/100, on apixaban. First two actions', o: ['Lower systolic to 130 to 140 and reverse the anticoagulant', 'Lower systolic to 110 and give platelets', 'Wait for MRI', 'Give tranexamic acid only'], a: 'Lower systolic to 130 to 140 and reverse the anticoagulant', w: 'Both limit growth, and both are urgent.'}},
   {h: 'Subarachnoid haemorrhage: suspect it', v: {f: 'sah', cap: 'Blood in the cisterns in front of the brainstem (A) and in the ventricles (B).'}, p: `**Thunderclap headache**: worst ever, peak within a minute. Often with collapse, vomiting, neck stiffness.

- **CT within 6 hours** on a good scanner, read by an expert, with a normal examination: a negative scan is enough to exclude it.
- **After 6 hours**, or with any neurological sign: if CT is negative, do a **lumbar puncture**, looking for xanthochromia.
- Blood found: **CT angiography**, then catheter angiography.

Around one in ten has a warning leak in the weeks before.`},
   {h: 'Subarachnoid haemorrhage: treat it', v: {f: 'spasm', cap: 'An aneurysm (A, B) and later narrowing of the artery from vasospasm (C, arrow).'}, p: `| Danger | When | Action |
| Rebleeding | First 24 hours | Secure the aneurysm early, within 24 hours: coil or clip |
| Hydrocephalus | First days | External ventricular drain |
| Delayed ischaemia, vasospasm | Day 4 to 14 | **Nimodipine 60 mg every 4 hours for 21 days**; normal blood volume; raise pressure if symptoms appear |
| Low sodium | First 2 weeks | Give salt; do not restrict fluid |
| Seizures | Early | Treat if they occur; avoid phenytoin |

Avoid big swings in blood pressure before the aneurysm is secured. No single target is proved; many units keep systolic under 160.`}],
  k: ['Deep: pressure. Lobar in the old: amyloid. Lobar in the young: look for a malformation.', 'ICH: systolic to 140, not under 130; reverse; call the surgeon for the cerebellum.', 'Thunderclap headache: CT, and lumbar puncture if late and negative.', 'Nimodipine for 21 days; expect spasm from day 4.'],
  x: [{q: 'A 76-year-old without hypertension has a second lobar haemorrhage and microbleeds near the cortex. The cause is', o: ['Cerebral amyloid angiopathy', 'Hypertension', 'Aneurysm', 'Tumour'], a: 'Cerebral amyloid angiopathy', w: 'Lobar, recurrent, cortical microbleeds. Think hard before giving any anticoagulant.'}, {q: 'Thunderclap headache 20 hours ago, normal CT. Next', o: ['Lumbar puncture', 'Discharge', 'Repeat CT tomorrow', 'Triptan'], a: 'Lumbar puncture', w: 'After 6 hours a negative CT is not enough. CT angiography is an alternative in some protocols.'}, {q: 'Day 7 after an aneurysm bleed: new right weakness, CT shows no new blood. Think of', o: ['Delayed cerebral ischaemia', 'Rebleeding', 'Seizure only', 'Meningitis'], a: 'Delayed cerebral ischaemia', w: 'Day 4 to 14 is the spasm window. Raise the pressure and image the vessels.'}, {q: 'In ICH, lowering systolic pressure below 130 is', o: ['Potentially harmful', 'The target', 'Needed in all', 'Useful only in lobar bleeds'], a: 'Potentially harmful', w: 'The 2022 guideline warns against it in mild to moderate ICH.'}],
  r: [['AHA/ASA 2026 guideline: intracerebral haemorrhage, top messages', 'https://professional.heart.org/en/science-news/-/media/8F84B030E42A48F5A56370793520727F.ashx'], ['AHA/ASA 2023 guideline: subarachnoid haemorrhage', 'https://doi.org/10.1161/STR.0000000000000436']]},
 {t: 'After the first day: prevent the next one', m: 13, g: ['Choose antiplatelet or anticoagulant', 'Set long-term targets', 'Prevent complications and plan recovery'],
  s: [
   {h: 'Antiplatelet or anticoagulant?', v: {f: 'af-ecg', cap: 'This one finding changes the treatment from aspirin to an anticoagulant.'}, p: `| Cause | Drug |
| Atrial fibrillation | Direct oral anticoagulant |
| Mechanical valve, or moderate to severe mitral stenosis | Warfarin |
| Minor stroke or high-risk TIA, not from the heart | Aspirin **plus** clopidogrel for 21 days, then one |
| Other non-cardiac stroke | One antiplatelet: aspirin or clopidogrel |

Load both drugs, ideally within 24 hours. Longer than about 90 days of two drugs adds bleeding without benefit.

**When to start an anticoagulant after an AF stroke:** in milder strokes, early (within about 4 days) is as safe as waiting. With a large infarct or bleeding, wait longer and repeat the scan.`, q: {q: 'TIA with ABCD2 of 5, sinus rhythm, no carotid stenosis. Best treatment from today', o: ['Aspirin plus clopidogrel for 21 days, then one', 'Apixaban', 'Aspirin alone for life', 'Warfarin'], a: 'Aspirin plus clopidogrel for 21 days, then one', w: 'Short dual therapy cuts early recurrence. The benefit is in the first three weeks.'}},
   {h: 'The carotid', v: {f: 'cta-lvo', cap: 'Vessel imaging finds the patients who need a surgeon.'}, p: `Symptomatic stenosis of **70 to 99%**: endarterectomy, ideally **within 2 weeks**. At 50 to 69% it helps selected patients, more so men. Under 50% or full occlusion: medicine only.

Stenting is an alternative, better suited to people under 70 or with difficult necks.`},
   {h: 'Targets', v: {f: 'os-willis', cap: 'The vessels you are protecting.'}, p: `| Factor | Aim |
| Blood pressure | Under 130/80 |
| LDL cholesterol | Under 70 mg/dL (1.8 mmol/L) if atherosclerotic: atorvastatin 80 mg, add ezetimibe |
| HbA1c | About 7% or below for most |
| Smoking | Stop completely |
| Activity | 150 minutes a week |
| Sleep apnoea | Ask and test |

High blood pressure is the largest single risk factor for every kind of stroke.`},
   {h: 'Complications on the ward', v: {f: 'eeg-lpd', cap: 'EEG in a patient with an acute right MCA stroke: repeating discharges over the right temporal region, a sign of irritable cortex.'}, p: `- **Pneumonia**: the leading cause of death after the first week. Swallow screen, upright feeding, mouth care.
- **Deep vein thrombosis**: compression devices, then heparin if appropriate.
- **Seizures**: treat if they happen; no routine prevention.
- **Depression**: about one in three. Ask.
- **Shoulder pain and spasticity**: support the arm; botulinum toxin for focal spasticity.
- Pressure sores, urinary infection, falls.`},
   {h: 'Recovery', v: {ctx: ['Precentral', 'Postcentral', 'Paracentral'], c: '#45d199'}, p: `Most movement recovery comes in the first **three months**; language and function can improve for much longer. The dose of practice matters more than the brand of therapy.

Before discharge, answer five questions: What was the cause? Which drug, for how long? What are the targets? Can they drive or work? Who do they call if it happens again?

! Teach the family **BE FAST**. The next stroke may be theirs to recognise.`, tool: {n: 'Finish: solve the clinical and expert cases', d: 'Set the depth to Expert and work through the last four cases.', h: 'stroke.html#cases'}}],
  k: ['AF: anticoagulate. Minor non-cardiac stroke or high-risk TIA: two antiplatelets for 21 days.', 'Carotid 70 to 99% with symptoms: surgery within 2 weeks.', 'BP under 130/80, LDL under 70.', 'Swallowing, clots, mood: check them all.'],
  x: [{q: 'Left hemisphere TIA and an 85% left carotid stenosis. Best plan', o: ['Endarterectomy within 2 weeks', 'Medicine and review in 6 months', 'Right carotid surgery', 'Anticoagulate for life'], a: 'Endarterectomy within 2 weeks', w: 'The benefit fades quickly as the weeks pass.'}, {q: 'Stroke with atrial fibrillation and a mechanical mitral valve. Use', o: ['Warfarin', 'Apixaban', 'Aspirin and clopidogrel', 'Dabigatran'], a: 'Warfarin', w: 'Direct anticoagulants are unsafe with mechanical valves.'}, {q: 'Leading cause of death after the first week of a stroke', o: ['Pneumonia', 'Recurrent stroke', 'Seizures', 'Depression'], a: 'Pneumonia', w: 'Infections and heart problems dominate after the early brain deaths. Swallow screening prevents many.'}],
  r: [['AHA/ASA 2021 guideline: secondary prevention', 'https://doi.org/10.1161/STR.0000000000000375']]}]}
]};
