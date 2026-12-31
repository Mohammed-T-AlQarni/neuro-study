/* Course: brain tumours. WHO CNS5 2021, EANO guidelines. Sources checked in /work/tumour/SOURCES.md. */
(window.COURSES = window.COURSES || {}).tumour = {n: 'Brain tumours', short: 'Tumours', lead: 'Six lectures: how tumours show themselves, how to read the MRI of a mass, the gliomas, the tumours outside the brain, metastases, lymphoma, children and syndromes, and how to treat.',
note: 'Names and grades follow the WHO classification of 2021. Treatment follows the European (EANO) guidelines and the main trials. Drugs, doses and approvals differ by country, so check local guidance.',
units: [
{n: 'Understand', d: 'Who gets a tumour, how it shows itself, and what the scan tells you.', l: [
 {t: 'How tumours show themselves', m: 11, g: ['Recognise the four ways a tumour presents', 'Link the place of a tumour to its signs', 'Decide who needs a scan, and how fast'],
  s: [
   {h: 'Weeks, not minutes', v: {f: 'tu-gbm1', cap: 'MRI with contrast: a tumour in the left hemisphere pushes the midline. The published patient, 73, could not find words.'}, p: `A stroke comes in seconds. A tumour grows, so the story runs over **weeks or months** and gets steadily worse.

There are four common ways in:

1. **A seizure**, often in a person who is otherwise well.
2. **A focal sign that spreads**: weak hand, then arm, then leg.
3. **Change of mind or person**: slow, forgetful, not interested.
4. **Raised pressure**: headache, vomiting, blurred sight, sleepiness.

Two things can break the slow rule. A tumour can **bleed**, and a seizure can leave a weakness for hours. Both can look like a stroke.`, q: {q: 'Which story fits a tumour best?', o: ['Left hand clumsy for six weeks, now the leg', 'Left arm weak at once while drinking tea', 'Left arm numb for ten minutes, then normal', 'Both feet numb and slowly rising for years'], a: 'Left hand clumsy for six weeks, now the leg', w: 'One area, slowly spreading. Sudden loss suggests stroke, a short spell a TIA or a migraine aura, and both feet a neuropathy.'}},
   {h: 'The place makes the sign', v: {f: 'tu-olfact', cap: 'Seen from the side: a meningioma (arrow) under the frontal lobes. In this patient it was first taken for depression.'}, p: `| Place | What you find |
| [[Frontal::anat.html#body/brain/cx:L:Rostral Middle Frontal]] | Apathy, poor judgement, small steps, wet without concern |
| [[Motor strip::anat.html#body/brain/cx:L:Precentral]] | Weak face, arm or leg on the other side; focal jerks |
| Dominant temporal | Wrong words, trouble understanding |
| Parietal | Sensory loss, neglect, trouble dressing |
| Occipital | Loss of half the field |
| [[Cerebellum::anat.html#body/cereb/cb:L:Crus I]] | Unsteady, clumsy on the same side |
| [[Chiasm::anat.html#body/cn/dp:chiasm]] | Loss of both outer fields |

Apathy without sadness after the age of 50 is a frontal sign until you have looked. Ask about smell, walking and the bladder.

A mass on the falx presses the leg areas of [[both motor strips::fig:tu-falx~Meningioma on the falx, seen from the front. The published patient had painless leg weakness.]]. Weak legs do not always come from the spine.`},
   {h: 'Headache and pressure', v: {f: 'tu-papil', cap: 'A severely swollen optic disc with a red haemorrhage at its edge. The disc edge is gone.'}, p: `Many people with a tumour have headache, but the "textbook" morning headache is **uncommon** at the start. Often it feels like tension-type headache. Headache as the only sign, with a normal examination, is seldom a tumour.

What should worry you:

- New or changed, and growing week by week
- Worse on lying down, coughing or waking, or with vomiting
- With a seizure, a focal sign or a change of person
- In someone with cancer or weak immunity

Look at both discs. [[Papilloedema::lab.html#headache/pics/papil]] means a scan now.

! Drowsiness, vomiting, a slow pulse and rising blood pressure mean the brain is running out of room. Call for help and get a CT at once. No lumbar puncture.`, q: {q: 'Headache for three weeks, vomiting, both discs swollen. What next?', o: ['Urgent brain imaging', 'Lumbar puncture today', 'Eye clinic next week', 'Trial of a triptan'], a: 'Urgent brain imaging', w: 'With swollen discs the scan comes first. A lumbar puncture below a mass or blocked CSF can cause herniation.'}},
   {h: 'Seizures', v: {f: 'tu-mismatch', cap: 'A slow-growing type: IDH-mutant astrocytoma in the right temporal lobe, T2 left and FLAIR right.'}, p: `A seizure is the first symptom in about **20 to 40%** of people with a brain tumour. It is more common with slow, lower-grade gliomas than with fast ones, partly because they lie in or near the cortex for years.

The start gives the place: a jerking thumb, a strange smell, words that will not come. Watch a [[focal seizure on EEG::epi.html]] in the epilepsy course.

A first focal seizure in an adult needs an **MRI with contrast**, even when the examination and the EEG are normal.`},
   {h: 'Who gets which tumour', v: {f: 'tu-medullo', cap: 'A boy of five: a mass fills the space behind the brainstem and blocks the fourth ventricle.'}, p: `Metastases are the most common cancers inside the adult skull. Of the tumours that **start** there, large American data count:

- **Meningioma**: about 4 in 10, more in women, median age 67.
- **Glioblastoma**: about 1 in 7 of all, but half of the malignant ones. More in men, median age 65.

In adults most tumours lie above the tentorium. In **children** many lie below it, in the [[posterior fossa::anat.html#body/vent/vt:Fourth Ventricle]], and they block CSF early.

In Saudi Arabia recorded brain cancer is less common than in Western registries: about 2.4 in 100,000 men and 1.6 in 100,000 women a year, adjusted for age. A younger population may explain part of this.`, tool: {n: 'Try it: cases', d: 'Start with "Losing his words". Take the history, then choose the first step.', h: 'lab.html#tumour/cases/c2'}},
   {h: 'How fast to scan', v: {f: 'tu-hydro', cap: 'T2 MRI: a bright cyst at the back (C) and wide side ventricles (D). The CSF is blocked.'}, p: `**Now:** drowsy, papilloedema, a new focal deficit, a series of seizures, vomiting with headache and ataxia.

**Soon, in days and not months:** first focal seizure with full recovery, slow change of person, mild new sign in someone with cancer.

CT without contrast is quick and shows blood, shift and wide ventricles. It can **miss** small and slow tumours. MRI with contrast is the test that counts.`}],
  k: ['Steady worsening over weeks suggests a mass.', 'The place decides the sign; the speed hints at the type.', 'New focal seizure in an adult: MRI with contrast.', 'Swollen discs or drowsiness: image now, no lumbar puncture.'],
  x: [{q: 'A man of 61 has been treated for depression for eight months without effect. He is flat, walks with small steps and cannot smell coffee. Best step?', o: ['MRI of the brain with contrast', 'A different antidepressant', 'Dopamine test for Parkinson disease', 'Memory clinic in six months'], a: 'MRI of the brain with contrast', w: 'Apathy, gait change and loss of smell together point under the frontal lobes.'},
      {q: 'A woman of 35 had one seizure that began in the left hand. Examination, CT and EEG are normal. What now?', o: ['MRI with contrast', 'Reassure her fully', 'Repeat CT in a year', 'Lumbar puncture'], a: 'MRI with contrast', w: 'A focal start needs MRI. CT and EEG can both be normal with a slow glioma.'},
      {q: 'A man of 55 develops right arm weakness in one minute. CT shows a bleed with a lot of swelling in an unusual place. He once had a melanoma removed. What must you add to the list?', o: ['A metastasis that bled', 'A migraine aura', 'A lacunar stroke', 'A colloid cyst'], a: 'A metastasis that bled', w: 'Melanoma metastases bleed easily. A sudden start does not exclude a tumour.'}],
  r: [['Price et al. CBTRUS report 2018 to 2022. Neuro Oncol 2025', 'https://doi.org/10.1093/neuonc/noaf194'], ['Palmieri et al. Update on headache and brain tumors. Cephalalgia 2021', 'https://doi.org/10.1177/0333102420974351'], ['Almatroudi. Brain tumors in Saudi Arabia. Healthcare 2022', 'https://doi.org/10.3390/healthcare10091796']]},

 {t: 'Reading the MRI of a mass', m: 12, g: ['Decide whether a mass is inside or outside the brain', 'Describe enhancement, oedema and shift', 'Know what spectroscopy and diffusion add'],
  s: [
   {h: 'Five questions, always the same', v: {lab: 'tumour/mri/ring', s: 16, v: 1, cap: 'Real glioma, right frontal lobe, T1 with contrast. Scroll up and down and change to FLAIR.'}, p: `1. **Where** is it, and is it one or many?
2. **Inside or outside** the brain?
3. Does it take up **contrast**, and in what pattern?
4. How much **oedema**?
5. Is there **danger**: shift, blocked ventricles, blood?

Only then give a short list of causes. The scan narrows the list. Tissue gives the name.

On MRI the patient's right is on the left of the picture.`, tool: {n: 'Try it: tumour MRI', d: 'Four gliomas in three views. Answer the five questions, then show the outlines.', h: 'lab.html#tumour/mri/ring'}},
   {h: 'What each view is for', v: {lab: 'tumour/mri/ring', s: 15, v: 0, show: 1, cap: 'The same tumour on FLAIR. Blue: oedema. Yellow: dead tissue or tumour that does not enhance. Red: tumour that enhances (labels of the dataset).'}, p: `| View | Use it for |
| T1 | Anatomy; bright means fat, blood, protein or melanin |
| T1 with contrast | Where the blood-brain barrier is broken |
| T2 and FLAIR | Oedema and tumour that does not enhance |
| DWI and ADC | Crowded cells and pus (dark on ADC) |
| SWI | Blood and calcium |

Contrast leaks out where vessels are abnormal. It marks the leak, **not the edge** of the tumour. In a glioma, cells also lie in the FLAIR change beyond the bright ring.`},
   {h: 'Inside or outside the brain', v: {f: 'tu-cleft', cap: 'T2: a dark mass outside the brain. Black arrowhead: thin line of CSF. White arrowhead: cortex pushed in. This was a solitary fibrous tumour of the dura.'}, p: `This is the most useful split, because most masses outside the brain (**extra-axial**) in adults are meningiomas or schwannomas.

Signs that it is outside:

- A thin line of CSF between mass and brain
- Grey matter pushed inwards
- A broad base on the dura, often with a [[dural tail::fig:tu-mening~Small meningioma. C and D after contrast: even brightness and a dural tail (circle).]]
- Change in the bone beside it

Inside the brain (**intra-axial**): the cortex lies over the mass or is swollen by it. Think of metastasis, glioma, lymphoma, abscess.`, q: {q: 'Which sign says a mass lies outside the brain?', o: ['A line of CSF between it and the cortex', 'A dead centre with a bright thick wall', 'Oedema that reaches far into white matter', 'Spread through the corpus callosum'], a: 'A line of CSF between it and the cortex', w: 'CSF between mass and brain means the mass sits outside. Oedema can occur with both.'}},
   {h: 'The ring', v: {f: 'tu-gbmset', cap: 'Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: dark wall, bright centre (arrow).'}, p: `A ring means a wall that leaks and a centre that does not enhance. Four causes to know:

- **High-grade glioma**: thick, uneven wall; often one lesion.
- **Metastasis**: round, often several, at the border of grey and white matter, wide oedema.
- **Abscess**: thin smooth wall, and the **centre is dark on ADC** because pus is thick.
- **Demyelination**: the ring is often open on one side, with little pressure.

In a glioblastoma it is usually the wall that is dark on ADC and the dead centre that is bright. No rule is perfect. Fever may be absent in an abscess, so ask about teeth, ears, heart and immunity.

! A ring with a centre dark on ADC is an abscess until shown otherwise. Call neurosurgery the same day.`, q: {q: 'A thin smooth ring; the centre is dark on the ADC map. First thought?', o: ['Abscess', 'Glioblastoma', 'Meningioma', 'Old infarct'], a: 'Abscess', w: 'Thick pus stops water from moving, so ADC is low in the centre.'}},
   {h: 'No contrast, or solid contrast', v: {lab: 'tumour/mri/nonenh', s: 13, v: 1, show: 1, cap: 'Real glioma, left insula, T1 with contrast. The whole mass (yellow) stays dark. Change to T2 and it is bright.'}, p: `**No contrast uptake** suggests a lower-grade diffuse glioma, but does not prove it. Some glioblastomas do not enhance at first.

**Solid, even uptake** inside the brain, beside the ventricles, dark on ADC: think of [[lymphoma::lab.html#tumour/pics/pcnsl]].

**Solid, even uptake on the surface**: meningioma.

**Across the corpus callosum** ([[see one::lab.html#tumour/mri/callosum]]): glioblastoma or lymphoma.`},
   {h: 'Oedema, shift and spectroscopy', v: {f: 'tu-mrs', cap: 'Spectrum from the marked box in a glioblastoma. The tall peak is choline. NAA is low.'}, p: `**Vasogenic oedema** is fluid from leaking vessels. It follows the white matter like fingers and spares the cortex. Steroids reduce it. The swelling of a fresh stroke involves the cortex too, and steroids do not help it.

**Shift** of the midline, a trapped ventricle and lost cisterns are emergencies.

**Spectroscopy** measures chemicals in a small box. **Choline** rises when membranes are built, **NAA** falls when neurons are lost. High choline with low NAA supports a tumour. Inflammation can look alike, so it helps to choose the place for a biopsy and does not replace it.

**Perfusion** shows blood volume, usually high in fast gliomas.`}],
  k: ['Ask the same five questions of every mass.', 'CSF line, pushed cortex, dural base: outside the brain.', 'Contrast marks a leak, not the edge of a glioma.', 'Ring with a centre dark on ADC: abscess first.'],
  x: [{q: 'MRI of a man of 50 shows three round rings at the grey-white border with wide oedema. No fever, centres bright on ADC. What do you look for next?', o: ['A cancer elsewhere, such as lung or skin', 'A clot in one of the carotid arteries', 'Bands in the CSF by lumbar puncture', 'A gene fault in his close relatives'], a: 'A cancer elsewhere, such as lung or skin', w: 'Several rings at the grey-white border suggest metastases. Lumbar puncture is not the first step with masses and swelling.'},
      {q: 'A mass takes up no contrast. The patient asks if that means it is benign. Best answer?', o: ['Not certain: tissue and gene tests decide', 'Yes: tumours that enhance are the bad ones', 'No: such tumours are the fastest growing', 'Yes, if there is no headache with it'], a: 'Not certain: tissue and gene tests decide', w: 'No uptake makes a lower grade more likely but does not prove it.'},
      {q: 'A woman of 60 has a mass on the surface of the brain with even contrast uptake and a tail along the dura. Which statement is right?', o: ['Meningioma is most likely; other dural tumours exist', 'The tail proves meningioma, so no other test is needed', 'The tail shows that the tumour started inside the brain', 'It must be a metastasis because it takes up contrast'], a: 'Meningioma is most likely; other dural tumours exist', w: 'The dural tail is typical and not unique. Metastasis and solitary fibrous tumour of the dura can look alike.'}],
  r: [['Alam et al. Diagnostic imaging in brain tumors. Front Radiol 2026', 'https://doi.org/10.3389/fradi.2026.1914188'], ['Bayela et al. Unusual presentations of meningiomas. SA J Radiol 2026', 'https://doi.org/10.4102/sajr.v30i1.3480'], ['Antonelli et al. The Medical Segmentation Decathlon. Nat Commun 2022', 'https://doi.org/10.1038/s41467-022-30695-9']]}]},
{n: 'Diagnose', d: 'The families of tumours, one by one.', l: [
 {t: 'Gliomas', m: 13, g: ['Name the three diffuse gliomas of adults', 'Explain IDH, 1p/19q and MGMT in one line each', 'Outline the treatment of each type'],
  s: [
   {h: 'Three names, two gene tests', v: {f: 'tu-idh', cap: 'Tumour cells stained brown by an antibody against the common IDH1 mutation. This was an oligodendroglioma.'}, p: `Diffuse gliomas grow from glial-type cells and creep along the white matter. That is why a surgeon cannot remove the last cell.

Since 2021 the WHO names them by **genes plus microscope**:

| Name | Genes | Grade |
| Astrocytoma | IDH mutant, 1p/19q intact | 2, 3 or 4 |
| Oligodendroglioma | IDH mutant, 1p/19q lost | 2 or 3 |
| Glioblastoma | IDH wildtype | 4 |

**IDH** is an enzyme gene. A mutant IDH usually means a younger adult and a slower disease. **1p/19q** loss means that one arm of chromosome 1 and one of 19 are missing.

The old names "anaplastic astrocytoma" and "IDH-mutant glioblastoma" are no longer used.`, q: {q: 'IDH mutant, 1p/19q lost. What is it?', o: ['Oligodendroglioma', 'Astrocytoma', 'Glioblastoma', 'Ependymoma'], a: 'Oligodendroglioma', w: 'Both changes are needed for the name. IDH mutant with intact 1p/19q is astrocytoma.'}},
   {h: 'Glioblastoma', v: {f: 'tu-palis', cap: 'Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.'}, p: `The most common malignant tumour that starts in the adult brain. It grows over weeks to a few months.

Under the microscope look for **necrosis**, often with cells in a fence round it (palisading), and [[new clumped vessels::lab.html#tumour/pics/gbmhist]].

An IDH-wildtype diffuse astrocytic tumour of an adult is glioblastoma if it has **one** of these: necrosis, new vessels, TERT promoter mutation, EGFR amplification, or gain of chromosome 7 with loss of 10. So a tumour that looks mild can still be grade 4.

On MRI: a thick ring, wide FLAIR change, sometimes a [[butterfly::fig:tu-butterfly~Glioblastoma across the front of the corpus callosum.]] across the midline.`},
   {h: 'Astrocytoma and oligodendroglioma', v: {f: 'tu-oligo', cap: 'Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow map (d).'}, p: `Both are found mostly in younger adults, and a seizure is the usual start.

**Astrocytoma, IDH mutant.** The [[T2-FLAIR mismatch::fig:tu-mismatch~IDH-mutant astrocytoma. T2 bright, FLAIR dark with a bright rim.]] (bright on T2, dark on FLAIR with a bright rim) is about 99% specific among adult diffuse gliomas. It is seen in fewer than half. Loss of both copies of **CDKN2A/B** makes it grade 4, whatever the microscope shows.

**Oligodendroglioma.** Frontal, touching the cortex, often with **calcium**. Cells look like [[fried eggs::lab.html#tumour/pics/fried]]. The outlook is generally better than for an astrocytoma of the same grade.

They are called lower-grade, not benign: with time most grow and can become more malignant.`, q: {q: 'Which finding turns an IDH-mutant astrocytoma into grade 4 on its own?', o: ['CDKN2A/B loss in both copies', 'MGMT promoter methylation', 'Calcium on the CT scan', 'A seizure as first symptom'], a: 'CDKN2A/B loss in both copies', w: 'MGMT helps to choose a drug and does not set the grade.'}},
   {h: 'MGMT: will the drug work?', v: {f: 'tu-gbmhist', cap: 'Two fields of one glioblastoma: necrosis (C) and a tuft of new vessel cells (D).'}, p: `**Temozolomide** kills by damaging DNA. **MGMT** is an enzyme that repairs this damage.

If the MGMT promoter is **methylated**, the gene is switched off, repair is weak, and the drug works better. In glioblastoma the test matters most in older or frail patients: it helps to decide who should have the drug at all.

IDH and 1p/19q give the **name**. MGMT helps with the **drug**.`},
   {h: 'Treatment by type', v: {lab: 'tumour/mri/left', s: 15, v: 1, cap: 'Real glioma, left temporal and parietal lobes (side worked out, not recorded). This is language area if the left side is dominant. How much can be removed depends on what lies next to it.'}, p: `For all: **remove as much as is safe**, or take a biopsy if removal would do harm.

**Glioblastoma.** Radiotherapy 60 Gy over six weeks with daily temozolomide, then six monthly cycles (the Stupp plan). In the trial, median survival rose from 12.1 to **14.6 months**, and survival at two years from 10.4% to 26.5%. Over about 65 to 70, or if frail: a shorter course, with temozolomide guided by MGMT.

**IDH-mutant grade 2.** After surgery some patients can be watched. Others need radiotherapy, then chemotherapy. For grade 2 tumours that do not need these at once, **vorasidenib**, a tablet that blocks mutant IDH, delayed growth: 27.7 against 11.1 months. Check liver enzymes. Its effect on length of life is not yet known.

**Oligodendroglioma needing treatment.** Radiotherapy, then PCV (procarbazine, lomustine, vincristine).`, d: `Vorasidenib was tested in the INDIGO trial: 331 people aged 12 or more, grade 2 IDH-mutant glioma, surgery as the only treatment before, no need for radiotherapy or chemotherapy at once. A raised ALT of grade 3 or more was seen in about 10%. Follow-up in 2025 also showed fewer seizures. It was approved in the United States in 2024 and in the European Union in 2025. Ask whether it is available and covered where you work.`, tool: {n: 'Try it: compare two scans', d: 'Put glioblastoma beside lymphoma and name three differences.', h: 'lab.html#tumour/pics/compare'}}],
  k: ['IDH and 1p/19q give the name; MGMT guides the drug.', 'IDH wildtype with one of five features is glioblastoma.', 'T2-FLAIR mismatch: very specific, often absent.', 'Glioblastoma: safe removal, radiotherapy with temozolomide, six cycles.'],
  x: [{q: 'A woman of 38 has a frontal mass with calcium that reaches the cortex. The report says IDH mutant, 1p/19q lost, grade 3. The tumour was removed. Usual treatment?', o: ['Radiotherapy followed by PCV', 'Temozolomide for one month', 'Whole-brain radiotherapy', 'High-dose methotrexate'], a: 'Radiotherapy followed by PCV', w: 'This is oligodendroglioma grade 3. Radiotherapy with PCV is the standard; a few selected patients may be watched.'},
      {q: 'A biopsy from a man of 63 looks like a grade 2 astrocytoma. IDH is wildtype and the TERT promoter is mutated. What is the diagnosis?', o: ['Glioblastoma, grade 4', 'Astrocytoma, grade 2', 'Oligodendroglioma, grade 2', 'Pilocytic astrocytoma, grade 1'], a: 'Glioblastoma, grade 4', w: 'In an adult with an IDH-wildtype diffuse astrocytic tumour, TERT promoter mutation is enough.'},
      {q: 'A man of 74 with glioblastoma is frail. The MGMT promoter is not methylated. What fits best?', o: ['A short course of radiotherapy', 'Six weeks of full chemoradiotherapy', 'Temozolomide alone for a year', 'Vorasidenib tablets every day'], a: 'A short course of radiotherapy', w: 'Without methylation temozolomide adds little in this group. Supportive care alone is also a fair choice if he prefers it. Vorasidenib is for IDH-mutant tumours.'}],
  r: [['Louis et al. The 2021 WHO classification of CNS tumors. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab106'], ['Weller et al. EANO guidelines on diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021', 'https://doi.org/10.1038/s41571-020-00447-z'], ['Stupp et al. Radiotherapy plus temozolomide for glioblastoma. N Engl J Med 2005', 'https://doi.org/10.1056/NEJMoa043330'], ['Mellinghoff et al. Vorasidenib in low-grade glioma (INDIGO). N Engl J Med 2023', 'https://doi.org/10.1056/NEJMoa2304194']]},

 {t: 'Meningioma, schwannoma, pituitary', m: 12, g: ['Recognise the common tumours outside the brain', 'Decide between watching and treating', 'Handle a pituitary mass safely'],
  s: [
   {h: 'Meningioma', v: {f: 'tu-mening', cap: 'Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).'}, p: `The most common tumour that starts inside the skull. It grows from cells of the arachnoid and pushes the brain. Most are **grade 1**. It is more common in women, after radiation to the head in childhood, and in NF2-related schwannomatosis (the new name of neurofibromatosis type 2).

On the scan: on the dura, smooth, bright and even after contrast, dural tail. On CT it may be dense, with [[calcium::fig:tu-mencalc~Plain CT: dense meningioma with calcium (black arrows) and oedema (white arrow).]] and thick bone beside it. The microscope shows [[whorls and psammoma bodies::lab.html#tumour/pics/psam]].

Signs depend on place: falx (legs), sphenoid wing (eye, seizures), olfactory groove (smell, person).`},
   {h: 'Watch or treat?', v: {f: 'tu-tail', cap: 'Meningioma of the left sphenoid wing and orbit after contrast. Arrowhead: dural tail. White arrow: oedema.'}, p: `MRI finds a meningioma by chance in about **1 in 100** people. Many never cause trouble.

- **Small, no symptoms:** watch. MRI every year for five years, then less often.
- **Symptoms, growth, or pressure on the brain:** remove it, with the dura it sits on, when this is safe.
- **Small but in a dangerous place, or growing again:** radiosurgery.
- **Grade 3, and many of grade 2:** radiotherapy after surgery.

There is no drug that works reliably. TERT promoter mutation or loss of both CDKN2A/B copies makes it grade 3.`, q: {q: 'A woman of 72 has a 1 cm meningioma found after a fall. No symptoms, no oedema. Best plan?', o: ['MRI each year', 'Early operation', 'Chemotherapy', 'No follow-up'], a: 'MRI each year', w: 'Small and silent: watch and scan.'}},
   {h: 'Vestibular schwannoma', v: {f: 'tu-vs', cap: 'T1 with contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.'}, p: `A benign tumour of the sheath of the [[eighth nerve::anat.html#body/cn/tr:CNVIII]].

- **Hearing loss on one side** in 94%
- **Tinnitus** in 83%
- Unsteadiness is common; a true spinning attack is less so
- Large ones: numb face, ataxia, hydrocephalus

! Sensorineural hearing loss or tinnitus on one side needs an MRI with contrast. Compare both ears with a tuning fork.

Small tumours can be watched with a yearly MRI or treated with radiosurgery. About half grow within five years. Tumours that press hard on the brainstem need surgery. After radiosurgery up to 30% swell for a while before they settle.

Both ears: [[NF2-related schwannomatosis::lab.html#tumour/pics/nf2]].`, q: {q: 'Which patient needs an MRI of the ear canals?', o: ['Nerve deafness in one ear for a year', 'Equal hearing loss in both ears at 80', 'Wax and a blocked feeling on one side', 'Short spins when turning over in bed'], a: 'Nerve deafness in one ear for a year', w: 'One-sided sensorineural loss is the usual first sign. The last one is positional vertigo.'}},
   {h: 'Pituitary tumours', v: {f: 'tu-pit', cap: 'Pituitary tumour from the side (left) and from the front (right). The arrow marks the chiasm, lifted and flattened.'}, p: `They harm in three ways: **pressure**, **too much** hormone, **too little** hormone.

Pressure from below hits the crossing fibres of the [[chiasm::anat.html#body/cn/dp:chiasm]]: [[bitemporal hemianopia::fig:tu-field~C left eye, D right eye. Black is the part not seen: the outer half on each side.]]. Patients bump into door frames and seldom name the field loss. Test it.

| Hormone | Picture |
| Prolactin | No periods, milk, low libido |
| Growth hormone | Large hands and jaw |
| ACTH | Cushing disease |
| None | Pressure and hormone lack |

Before any operation measure **prolactin** and **cortisol**, with the rest of the hormones. A prolactinoma is usually treated with **cabergoline** first, and sight often recovers. Pressure on the stalk by any mass raises prolactin a little.`},
   {h: 'Pituitary apoplexy', v: {f: 'ha-apoplexy', cap: 'MRI without contrast: bright blood in a pituitary tumour (marked with a ruler).'}, p: `Bleeding or infarction in a pituitary tumour, often one that nobody knew about.

**Sudden headache, vomiting, loss of sight, double vision.** It can copy a subarachnoid haemorrhage, and a plain CT may look normal.

The killer is **lack of cortisol**. If the patient is unstable, drowsy or losing sight: take blood for cortisol and give **hydrocortisone 100 to 200 mg into a vein** without waiting for the result. Then MRI, neurosurgery and endocrinology the same day.`, q: {q: 'Sudden headache, double vision, blood pressure 80/50. MRI: blood in the pituitary. First drug?', o: ['Hydrocortisone', 'Cabergoline', 'Levothyroxine', 'Mannitol'], a: 'Hydrocortisone', w: 'Low pressure means cortisol is missing. Levothyroxine before cortisol can make the crisis worse.'}},
   {h: 'Two more in the midline', v: {f: 'tu-cranio', cap: 'Craniopharyngiomas. Calcium on CT (C, arrows); a large bright cyst from the side (B, D).'}, p: `**Craniopharyngioma** lies above the sella, in children and in adults. It has cysts and **calcium**. Look for poor growth, thirst with much urine, weight gain and field loss. It is benign, but it sits against the hypothalamus, so surgery can cost hormones and sight.

**Colloid cyst** is a small ball at the [[foramen of Monro::fig:tu-colloid~CT: bright colloid cyst (arrow) at the exit of the side ventricles.]]. It can block both side ventricles at once. Headache that comes in sudden bouts, vomiting, collapse: treat as an emergency. Rarely it causes sudden death.`}],
  k: ['Small silent meningioma: watch with MRI.', 'One-sided nerve deafness: MRI with contrast.', 'Pituitary mass: prolactin and cortisol before the knife.', 'Apoplexy: hydrocortisone first, results later.'],
  x: [{q: 'A man of 48 has a 3 cm pituitary mass, bitemporal field loss and a very high prolactin. Sight is stable. What is the first treatment?', o: ['Cabergoline', 'Transsphenoidal surgery', 'Radiosurgery', 'Hydrocortisone'], a: 'Cabergoline', w: 'Large prolactinomas shrink with a dopamine agonist. Surgery comes first when sight fails fast, or when tablets fail.'},
      {q: 'A woman of 24 has schwannomas in both ear canals and a small meningioma. What is the next step for her family?', o: ['Genetic counselling and testing for NF2', 'Slit-lamp check for Lisch nodules only', 'No step, as these tumours are benign', 'CT of the kidneys for all her relatives'], a: 'Genetic counselling and testing for NF2', w: 'Tumours on both sides mean NF2-related schwannomatosis. It can pass to half of the children.'},
      {q: 'A woman of 30 has had three sudden severe headaches with vomiting. CT shows a bright ball at the foramen of Monro and wide side ventricles. She is now sleepy. What do you do?', o: ['Call neurosurgery at once', 'Book MRI for next week', 'Lumbar puncture for relief', 'Start a migraine preventive'], a: 'Call neurosurgery at once', w: 'This is acute hydrocephalus from a colloid cyst. A lumbar puncture is dangerous because the block lies above.'}],
  r: [['Goldbrunner et al. EANO guideline on meningiomas. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab150'], ['Goldbrunner et al. EANO guideline on vestibular schwannoma. Neuro Oncol 2020', 'https://doi.org/10.1093/neuonc/noz153'], ['Petersenn et al. Prolactin-secreting pituitary adenomas: consensus. Nat Rev Endocrinol 2023', 'https://doi.org/10.1038/s41574-023-00886-5'], ['Pituitary apoplexy: evolving evidence and management. Pituitary 2026', 'https://doi.org/10.1007/s11102-026-01801-7']]},

 {t: 'Metastases, lymphoma, children and syndromes', m: 14, g: ['Suspect metastases and leptomeningeal spread', 'Protect the biopsy when lymphoma is possible', 'Act on the child with raised pressure and the family with a syndrome'],
  s: [
   {h: 'Metastases', v: {f: 'tu-mets', cap: 'One ring with wide oedema in the right frontal lobe and a small second lesion nearer the midline. T2 left, contrast right.'}, p: `The most common malignant tumours in the adult brain. They come mainly from **lung, breast, melanoma, kidney and bowel**, and may be the first sign of the cancer.

They lodge at the border of grey and white matter, are round, enhance, and make a lot of oedema. One lesion alone can still be a metastasis.

**Bleeding** ones: think of [[melanoma::fig:tu-melmet~Plain CT: two melanoma metastases with blood (arrows).]], kidney cancer and choriocarcinoma.

If no cancer is known: examine skin, breasts, testes and nodes, and get a CT of chest, abdomen and pelvis. Take tissue from the easiest place. If the brain lesion is the only one, that means the brain.`},
   {h: 'Leptomeningeal disease', v: {f: 'tu-lepto', cap: 'After contrast, bright lines follow the folds of the cerebellum, the brainstem and the cisterns (arrows).'}, p: `Cancer cells spread in the CSF and over the surface of brain and cord. The clue is **several signs that do not fit one place**: a sixth nerve palsy, back pain, a weak foot, a bladder that does not empty, confusion.

1. **MRI with contrast of the brain and the whole spine.**
2. If there is no mass effect or blocked CSF: **lumbar puncture** for cytology. Send about 10 ml, quickly. If the first is negative, repeat it once.

Hydrocephalus can follow. The aim of treatment is mostly comfort and time, with drugs aimed at the cancer, and radiotherapy to painful places.`, q: {q: 'Breast cancer, now facial weakness, a weak left foot and urinary retention. MRI of the brain shows no mass. Next?', o: ['MRI of the whole spine with contrast', 'Nerve conduction in the left leg', 'Steroid tablets for Bell palsy', 'Ultrasound of the kidneys only'], a: 'MRI of the whole spine with contrast', w: 'Three unrelated places point to the CSF, and retention with weakness may be cord or cauda equina compression. It needs MRI today.'}},
   {h: 'Primary CNS lymphoma', v: {f: 'tu-pcnsl', cap: 'Lymphoma, right frontal lobe to the corpus callosum. Even enhancement (A) and low ADC (C).'}, p: `A B-cell lymphoma that lives in the brain, the eyes or the CSF. Weak immunity is a risk (HIV, transplant), but most patients today have normal immunity. The usual story: weeks of slowness, personality change, unsteady gait.

On MRI it is solid and even, dark on ADC, beside the ventricles or in the corpus callosum. With HIV it can form a ring.

! If lymphoma is possible and the patient is stable, give **no steroid before the biopsy**. The tumour can melt away and leave [[no diagnosis::lab.html#tumour/pics/lymh]]. If the patient is herniating, treat first.

Tests: HIV, slit-lamp examination of the eyes, body imaging. Treatment: **high-dose methotrexate**, then consolidation. Surgery is for the biopsy, not for removal.`, q: {q: 'A stable man has an even bright mass beside the ventricle. What do you hold back until tissue is taken?', o: ['Dexamethasone', 'Levetiracetam', 'Paracetamol', 'Contrast for MRI'], a: 'Dexamethasone', w: 'A steroid can shrink lymphoma within days and spoil the biopsy.'}},
   {h: 'The child', v: {f: 'tu-pilo', cap: 'Pilocytic astrocytoma: a sharp cyst in the right cerebellum. T1 (A), T2 (B). This patient was 24.'}, p: `| Tumour | Clue |
| Pilocytic astrocytoma | Cerebellar cyst with a bright nodule; often cured by removal |
| [[Medulloblastoma::fig:tu-medullo~Boy of five: mass in the fourth ventricle, seen from the side.]] | Midline, dark on ADC; spreads in the CSF |
| [[Ependymoma::fig:tu-ependy~Ependymoma of the fourth ventricle in a boy of 13.]] | Grows out of the fourth ventricle |
| [[Pontine glioma::fig:tu-dipg~Swollen bright pons in a boy of eight.]] | Weeks: sixth and seventh nerves, ataxia, long tracts; poor outlook |

Warning signs at any age: vomiting again and again, unsteady walking, new squint, a head held to one side, a change in behaviour, seizures without fever. In a baby: a head that grows too fast. In a teenager: puberty that stops.

A child with such signs who is well needs imaging **within four weeks**. A child who is drowsy, or has swollen discs, needs it **now**.`, d: `Medulloblastoma has molecular groups: WNT, SHH and non-WNT/non-SHH. WNT tumours do best. In the SHH group a TP53 mutation makes the outlook worse and may be inherited. Most diffuse gliomas of the pons in children are now called diffuse midline glioma, H3 K27-altered, grade 4. It can also grow in the thalamus and the cord, and in adults.`, tool: {n: 'Try it: vomiting before school', d: 'A child of six. Decide what is safe and what is not.', h: 'lab.html#tumour/cases/c7'}},
   {h: 'Four syndromes to recognise', v: {f: 'tu-tsc', cap: 'Tuberous sclerosis. CT: calcified nodules along the ventricles (arrows).'}, p: `All four are autosomal dominant. Healthy parents do not exclude them, because the change can be new in the child.

| Syndrome | Look for |
| [[NF1::fig:tu-nf1~Optic pathway glioma (arrows) in a girl of three with NF1.]] | Six or more brown spots, freckles in the armpits, neurofibromas, Lisch nodules, optic glioma |
| [[NF2-related schwannomatosis::fig:tu-nf2~Schwannomas in both ear canals (arrows).]] | Vestibular schwannoma on both sides, meningioma, ependymoma |
| [[Von Hippel-Lindau::fig:tu-vhleye~Haemangioblastomas of the retina with yellow leakage.]] | Haemangioblastoma of cerebellum, cord, retina; kidney cancer; phaeochromocytoma |
| [[Tuberous sclerosis::fig:tu-angiof~Facial angiofibromas.]] | Seizures, pale patches, facial angiofibromas, nodules, kidney and heart tumours |

NF1 needs two of these signs, or one sign in the child of an affected parent. Spots count if wider than 5 mm before puberty and 15 mm after it.

Before surgery in von Hippel-Lindau, test for **phaeochromocytoma**: an unknown one can cause a deadly rise in blood pressure under anaesthesia.`, q: {q: 'A man of 34 has a cerebellar haemangioblastoma. His father died of kidney cancer. Which test must come before surgery?', o: ['Metanephrines for phaeochromocytoma', 'Skin biopsy of a brown spot', 'Audiogram of both ears', 'EEG with sleep deprivation'], a: 'Metanephrines for phaeochromocytoma', w: 'This is probably von Hippel-Lindau disease. Then eyes, kidneys, spine and gene test.'}}],
  k: ['New neurological sign plus past cancer: urgent MRI.', 'Several unrelated signs: think of the CSF.', 'Possible lymphoma and stable: biopsy before steroids.', 'Vomiting child: check gait, eyes and discs.'],
  x: [{q: 'A man of 58 who smokes has one ring-shaped lesion in the brain. No cancer is known. He is stable. Best next step?', o: ['CT of chest, abdomen and pelvis', 'Whole-brain radiotherapy', 'Lumbar puncture for cytology', 'Repeat MRI in three months'], a: 'CT of chest, abdomen and pelvis', w: 'A single metastasis is common, and lung tissue may be easier to reach. If nothing is found, the brain lesion itself must be sampled.'},
      {q: 'A girl of 5 has a head tilt and has vomited for a month. She is alert and the discs are normal. What do you arrange?', o: ['MRI soon, within four weeks at most', 'Neck physiotherapy, then review', 'Treatment for reflux for two months', 'X-ray of the neck and nothing more'], a: 'MRI soon, within four weeks at most', w: 'Head tilt and repeated vomiting are warning signs of a posterior fossa tumour. If she becomes drowsy or the discs swell, image at once.'},
      {q: 'A woman with a transplanted kidney is slow and unsteady. MRI shows a mass beside the ventricle, dark on ADC. She is awake. What is the best order?', o: ['Biopsy, then steroids if needed', 'Steroids, then biopsy if it stays', 'Radiotherapy, then a biopsy', 'Steroids alone and a new scan'], a: 'Biopsy, then steroids if needed', w: 'Weak immunity makes lymphoma likely. Infection is also possible, another reason to get tissue first.'}],
  r: [['Vogelbaum et al. Treatment for brain metastases: ASCO-SNO-ASTRO. J Clin Oncol 2022', 'https://doi.org/10.1200/JCO.21.02314'], ['Le Rhun et al. Leptomeningeal metastasis: EANO-ESMO. ESMO Open 2023', 'https://doi.org/10.1016/j.esmoop.2023.101624'], ['Hoang-Xuan et al. EANO guidelines for PCNSL. Neuro Oncol 2023', 'https://doi.org/10.1093/neuonc/noac196'], ['Legius et al. Revised diagnostic criteria for NF1. Genet Med 2021', 'https://doi.org/10.1038/s41436-021-01170-5']]}]},
{n: 'Manage', d: 'The first hour, the tissue, the treatment and the person.', l: [
 {t: 'Treatment and care', m: 13, g: ['Give steroids and seizure drugs for the right reasons', 'Explain surgery, radiotherapy and drugs to a patient', 'Recognise the emergencies and the late effects'],
  s: [
   {h: 'The first hour', v: {f: 'tu-olfactflair', cap: 'FLAIR: a meningioma between the frontal lobes with bright oedema on both sides, more on the left (dashed arrow).'}, p: `Is this patient about to herniate? Look for a falling GCS, a large slow pupil, vomiting, a slow pulse with high pressure.

1. **ABC.** Head up 30 degrees, head straight, oxygen if low. Glucose.
2. **CT now.** Call neurosurgery and intensive care early.
3. **Mannitol or hypertonic saline** to buy time.
4. **Dexamethasone** if tumour oedema is the cause.
5. **Wide ventricles** need a drain or an operation, not a drug.
6. **Seizure?** Treat it at once. See [[status epilepticus::epi.html]].

**No lumbar puncture** with a mass, shift or blocked CSF.`, q: {q: 'A drowsy man has a cerebellar tumour and wide ventricles. What treats the cause of his drowsiness?', o: ['Draining the blocked CSF', 'A lumbar puncture', 'Levetiracetam', 'Radiotherapy'], a: 'Draining the blocked CSF', w: 'This is obstructive hydrocephalus. Neurosurgery drains it or removes the block.'}},
   {h: 'Steroids: for oedema, not for the tumour', v: {lab: 'tumour/mri/ring', s: 16, v: 0, show: 1, cap: 'Real glioma on FLAIR. Blue is the oedema: this is the part a steroid can shrink.'}, p: `**Dexamethasone** makes leaking vessels tighter. Many patients feel better within a day or two.

- **Mild symptoms:** 4 to 8 mg a day.
- **Severe signs of pressure:** about 16 mg a day, sometimes more at the start.
- **No symptoms:** usually none.
- **Possible lymphoma, stable:** none before the biopsy.

Use the lowest dose that works. After treatment, **reduce over about two weeks**, slower if it was given for long. Never stop suddenly after weeks of use: the adrenal glands need time.

Watch for high glucose, infection, poor sleep, mood change and weak thighs (steroid myopathy). Ask the local protocol about stomach protection and prevention of Pneumocystis in long courses.`, q: {q: 'A patient on dexamethasone for two months cannot rise from a chair. Reflexes and sensation are normal. Most likely?', o: ['Steroid myopathy', 'Cord compression', 'New stroke', 'Guillain-Barré syndrome'], a: 'Steroid myopathy', w: 'Weak thighs without sensory loss. Check the spine if there is back pain, a sensory level or bladder trouble. Then reduce the dose if you can.'}},
   {h: 'Seizure drugs', v: {lab: 'tumour/mri/nonenh', s: 13, v: 2, cap: 'Real glioma that does not enhance, in the left insula, T2. Its grade is not recorded. Slow tumours near the cortex are the ones that most often cause seizures.'}, p: `**One seizure with a tumour: treat.** The risk of another is high. **Levetiracetam** is a common choice, because it has few interactions with chemotherapy. Watch the mood. Phenytoin and carbamazepine speed up the breakdown of many drugs, dexamethasone among them.

**No seizure: no drug.** The American and European societies agree (2021): a preventive drug does not lower the risk of a first seizure enough to be worth it. Around an operation the evidence is too weak to advise it, and practice differs. If it is started for surgery, plan the day it stops.

Talk about driving. Rules differ, but nobody drives after a seizure until a doctor has cleared it.`},
   {h: 'Surgery', v: {f: 'tu-awake', cap: 'Awake surgery. Numbered tags mark points where a small current changed speech or movement.'}, p: `Surgery gives **tissue**, **room** and often **time**. In glioblastoma and in IDH-mutant glioma, removing more goes with longer survival, but only if function is kept.

Tools that help:

- [[Tract maps::fig:tu-tract~The motor fibres (pink) 2 to 3 mm behind a ring-shaped tumour.]] and functional MRI before the operation
- **Awake surgery** with stimulation near language or motor areas; [[stimulation::fig:tu-map~Tags on points that moved the body when stimulated: on the cortex (A) and in the depth (B).]] also works under anaesthesia for movement
- [[5-ALA::fig:tu-ala~The same cavity in white light and blue light. Tumour that is left glows pink (arrow).]], a drink that makes high-grade glioma glow

If removal is too risky, a needle **biopsy** still gives the name and the genes. An MRI within 24 to 48 hours after surgery shows what is left.`},
   {h: 'Radiotherapy and drugs', v: {f: 'tu-rtplan', cap: 'Radiotherapy plan for a tumour of the pons, seen from the side. Brown: the tumour. Blue: the target. Green, yellow and pink: lines of falling dose.'}, p: `**Radiotherapy in small daily doses** treats the tumour and a margin, over three to six weeks.

**Radiosurgery** gives one or a few large doses to a small target. For **one to four** brain metastases it is preferred to whole-brain radiotherapy, which harms memory more. If the whole brain must be treated, memantine and sparing the hippocampus help.

**Large metastasis with pressure, patient in good state:** surgery, then radiosurgery to the cavity.

**Drugs that fit the cancer** (for EGFR, ALK, HER2 or BRAF changes, and immunotherapy) also work in the brain. A team decides the order.

**Temozolomide**: check the blood count, above all platelets, and the liver. While it is given with radiotherapy, add prevention of Pneumocystis pneumonia.`, q: {q: 'A fit woman has three small lung cancer metastases (not small cell) and no systemic drug option. What is preferred?', o: ['Radiosurgery to each one', 'Whole-brain radiotherapy', 'Open surgery for all three', 'Temozolomide tablets'], a: 'Radiosurgery to each one', w: 'One to four lesions: radiosurgery alone, with regular MRI afterwards.'}},
   {h: 'It got bigger: is it back?', v: {f: 'tu-pseudo', cap: 'A metastasis before radiosurgery (a), larger at 4 months (b), smaller at 8 months (c).'}, p: `New bright tissue after treatment has three main causes.

| Cause | When, and clue |
| Real growth | Any time; high [[blood volume::fig:tu-dsc~After chemoradiotherapy. The lesion (white curve) has high blood volume, which favours growth.]] |
| Pseudoprogression | Mostly the first 12 weeks, up to 6 months; settles by itself |
| Radiation necrosis | Mostly after 6 months; may persist and swell |

A single MRI often cannot decide. If the patient is well, scan again in some weeks before you change the plan.

Late effects of radiotherapy: slow thinking, lack of pituitary hormones, stroke, and second tumours after many years.`},
   {h: 'The person', v: {f: 'tu-dmg', cap: 'Diffuse midline glioma of the thalamus (arrows). Some tumours cannot be removed, and care starts on the first day.'}, p: `- **Tell the truth in steps.** Ask what they want to know, and with whom. Give the name, what can be done, and what comes next.
- **Plan early.** Glioma can take away language and judgement. Ask about wishes and who should speak for the patient while they still can.
- **Clots.** Leg vein thrombosis and lung embolism are frequent in glioma, most of all in the first three months. A swollen leg or new breathlessness needs a test today. A proven clot is usually treated with an anticoagulant even with a brain tumour, but bleeding in the brain is a real risk, so decide with the team.
- **Tired, sad, not sleeping?** Look for a cause you can treat: steroid, drug, hormones, depression.
- **Palliative care** early, together with treatment. It is about symptoms and family, not only the last days.

! Ask at every visit: seizures, headache, steroid dose, mood, legs, and how the carer is.`, tool: {n: 'Try it: cases', d: 'Eight patients. Choose first steps, and what not to do.', h: 'lab.html#tumour/cases/c6'}}],
  k: ['Dexamethasone treats oedema: lowest dose, then reduce.', 'Seizure drug only after a seizure.', 'Hydrocephalus and herniation need a surgeon now.', 'Bigger on MRI early after radiotherapy is not always growth.'],
  x: [{q: 'A man has a new glioblastoma and has never had a seizure. The ward asks for levetiracetam "to be safe" for the next year. You say', o: ['No: it is started if he has a seizure', 'Yes: most such tumours cause seizures', 'Yes, with phenytoin during the first week', 'No: tumour patients must not have it'], a: 'No: it is started if he has a seizure', w: 'The 2021 guideline advises against long-term prevention without a seizure. Teach the family what to do if one happens.'},
      {q: 'Eight weeks after chemoradiotherapy for glioblastoma the MRI shows more contrast uptake. The patient feels well. Best plan?', o: ['Repeat the MRI, with perfusion', 'Stop all treatment as it failed', 'Double the radiotherapy dose', 'Open surgery within a few days'], a: 'Repeat the MRI, with perfusion', w: 'This is the time window of pseudoprogression. If he worsens, the plan changes earlier.'},
      {q: 'A woman with brain metastases has taken dexamethasone 8 mg a day for six weeks. A new doctor stops it on Friday. On Monday she is weak, vomits, and her blood pressure is 85/50. What happened, and what does she need?', o: ['Adrenal failure: hydrocortisone and fluids', 'Tumour bleeding: surgery on the same day', 'Drug allergy: adrenaline into the muscle', 'Low mood after steroids: an antidepressant'], a: 'Adrenal failure: hydrocortisone and fluids', w: 'After weeks of a steroid the adrenals sleep. Treat first, look for infection and image if she stays drowsy.'}],
  r: [['Weller et al. EANO guidelines on diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021', 'https://doi.org/10.1038/s41571-020-00447-z'], ['Walbert et al. SNO and EANO: anticonvulsant prophylaxis. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab152'], ['Ryken et al. The role of steroids in brain metastases. J Neurooncol 2010', 'https://doi.org/10.1007/s11060-009-0057-4'], ['Isaac. Post-therapy imaging of adult brain tumours. Insights Imaging 2026', 'https://doi.org/10.1186/s13244-026-02398-y']]}]}]};
