/* Course: the 4th year tab. College lectures of Block 3 (neurology, neurosurgery, CNS pathology, CNS imaging), written new. Plan and rules: HANDOFF.md, section 6d.
   More than in other courses: a part has b (short points for Teach mode) and see ([label, what peek.js opens]); a lecture has full (deeper lectures on this site). */
(window.COURSES = window.COURSES || {}).y4 = {n: '4th year: neurology and neurosurgery', short: '4th year', qs: 1, lead: 'The Block 3 lectures, written again in plain words with the real scan beside every step. After each one come the exam questions: AI-made, then Shaikah, then past years. Press Teach to present any lecture to a group.',
note: 'The lectures cover the college topics in new words. Where the college slides or an exam key differ from current guidelines, both are given. No neurologist has reviewed this page. Drugs and doses differ between hospitals, so check local guidance before you act. Pictures inside the questions come from the department\'s slides and past papers, shown with permission.',
units: [
{n: 'Neurology', d: 'Six college lectures, then Parkinson, Alzheimer and the lumbar puncture.', l: [
 {t: 'Headache and migraine', m: 16, g: ['Separate a primary from a secondary headache with the history', 'Name the red flags and the headaches that kill or blind', 'Diagnose and treat migraine, cluster headache and trigeminal neuralgia'], full: [['Headache course, 6 lectures', 'course.html#headache'], ['Headache station', 'osce.html#history/headache']],
  s: [
   {h: 'First decision: primary or secondary?', v: {f: 'ha-papil', cap: 'Both optic discs are swollen, with flame-shaped haemorrhages. The pressure in the head was raised. This is why you look at the discs in every new headache.'}, p: `In a **primary** headache the headache is the disease: migraine, tension-type, cluster. The examination is normal and no test makes the diagnosis.

In a **secondary** headache something else causes it: blood, infection, pressure, a clot, an inflamed artery.

The history decides. Ask about the **start** (seconds or weeks), the **length** of one attack, the **place**, what comes **with** it, what makes it **worse**, and on how many days a month a painkiller is taken. Then examine: [[both discs::fig:ha-papil~Papilloedema in both eyes.]], the temples from age 50, the neck, and a short neurological examination.

| In the attack the patient | Think of |
| Lies still in the dark | Migraine |
| Walks up and down | Cluster |
| Carries on working | Tension-type |`, b: ['**Primary:** the headache is the disease. Examination normal, no test needed.', '**Secondary:** something causes it. The history finds it.', 'Ask one thing first: **how long from nothing to the worst pain?**', 'Never finish without the [[optic discs::fig:ha-papil~Papilloedema in both eyes.]].'], see: [['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.'], ['The same eyes after treatment', 'fig:ha-papilafter~Three months after treatment began: clear edges.'], ['How to examine the eyes', 'osce.html#exam/eyes']], q: {q: 'A man of 50 has had a headache for six weeks. It is worse every morning, and his left arm is now weak. How do you describe the time course?', o: ['Subacute and progressive', 'Sudden and stable', 'Chronic and stable', 'Episodic and harmless'], a: 'Subacute and progressive', w: 'Weeks of worsening with a focal sign mean a mass until imaging shows otherwise.'}},
   {h: 'Red flags', v: {f: 'sah', cap: 'CT without contrast. White blood in the cisterns in front of the brainstem (A) and in the ventricles (B): subarachnoid haemorrhage.'}, p: `| Red flag | Think of |
| Worst pain within a minute | [[Subarachnoid haemorrhage::fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures (B).]] |
| Fever, neck stiffness | Meningitis, encephalitis |
| First headache after 50, jaw pain on chewing | [[Giant cell arteritis::fig:ha-halo~Dark ring of swollen wall round a temporal artery.]] |
| Worse in the morning, lying or straining, with vomiting | Raised pressure |
| Weakness, seizure, drowsiness | Mass, bleed, infection |
| Cancer or HIV | Metastasis, infection |
| Pregnancy, after birth, the pill | [[Clot in a venous sinus::fig:ha-delta~CT venogram: contrast runs round a dark clot, the empty delta sign.]] |
| Head injury | Subdural |

With a flag, image the brain. In an emergency this is a **CT without contrast**. From age 50 add **ESR and CRP**.

**Typical migraine with a normal examination needs no scan.**

! Giant cell arteritis can blind within hours. If you suspect it, give high-dose steroids first. The biopsy can wait some days.`, b: ['Seconds to the worst pain: [[subarachnoid blood::fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B).]].', 'After 50 with jaw pain: [[giant cell arteritis::fig:ha-halo~Dark ring of swollen wall round a temporal artery.]]. ESR, then steroids at once.', 'Pregnancy or the pill: [[a clot in the veins::fig:ha-delta~CT venogram: contrast runs round a dark clot, the empty delta sign.]].', 'Any red flag: image. **No red flag and typical migraine: no scan.**'], see: [['Blood on CT', 'fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B).'], ['Inflamed temporal artery', 'fig:ha-halo~Dark ring of swollen wall round a temporal artery.'], ['Clot in a sinus', 'fig:ha-delta~CT venogram: contrast runs round a dark clot, the empty delta sign.'], ['Red flag trainer', 'lab.html#headache/flags']], q: {q: 'A woman of 72 has a new pain at the right temple, and her jaw hurts when she chews. Which test first?', o: ['ESR and CRP', 'Lumbar puncture', 'EEG', 'Skull X-ray'], a: 'ESR and CRP', w: 'This is giant cell arteritis until shown otherwise. Do not wait for the biopsy to start steroids.'}},
   {h: 'Migraine: what happens in the brain', v: {f: 'ha-gowers', cap: 'Four stages of one aura, drawn by a patient of William Gowers. It moves step by step across half of the visual field.'}, p: `Migraine is a disease of **nerve cells**, not of blood vessels.

1. **Aura is a wave.** Neurons of the cortex discharge together and then fall silent. This **cortical spreading depression** starts in the [[occipital lobe::anat.html#body/brain/cx:L:Pericalcarine]] and creeps forward at 2 to 5 mm a minute. That is why the signs spread slowly.
2. **Pain comes from the trigeminal nerve.** Its [[first branch::anat.html#body/cn/tr:CNV]] supplies the meninges and their vessels. The endings release **CGRP** and substance P. Vessels widen and the nerve becomes oversensitive.
3. **Sensitisation.** Normal touch now hurts. "Even my hair hurts" is **allodynia**.

**Aura** comes in about one patient in four. It is mostly visual: [[zigzag lines::fig:ha-airy~Hubert Airy drew his own aura in 1870.]] round a blind patch. It builds up over 5 to 20 minutes, lasts less than an hour, and the headache follows.`, b: ['Aura is a **wave** across the cortex, from the [[occipital lobe::anat.html#body/brain/cx:L:Pericalcarine]] forwards.', 'It **spreads over minutes** and lasts under an hour.', 'Pain: the [[trigeminal nerve::anat.html#body/cn/tr:CNV]] releases **CGRP** round the vessels of the meninges.', 'Oversensitive nerves: "even my hair hurts".'], see: [['The aura marches', 'fig:ha-gowers~Four stages of one aura, drawn by a patient of William Gowers.'], ['Zigzag lines', 'fig:ha-airy~Hubert Airy drew his own aura in 1870.'], ['The wave, recorded', 'fig:ha-csd~A real recording on a human cortex. The slow wave passes from channel to channel (white arrows). These patients had a brain injury.'], ['Visual cortex in 3D', 'anat.html#body/brain/cx:L:Pericalcarine'], ['Trigeminal nerve in 3D', 'anat.html#body/cn/tr:CNV']], d: '**Aura or TIA?** An aura spreads, starts with something extra (light, tingling) and has happened before. A TIA comes all at once and only takes away. Weakness, a sudden start or a first aura after 50 is a TIA or stroke until shown otherwise.'},
   {h: 'Migraine: make the diagnosis', v: {f: 'ha-draw-dark', cap: 'A girl of 14 drew her migraine: light off, door closed, television down.'}, p: `**Migraine without aura:** attacks of **4 to 72 hours**, with

- at least **two of four**: one-sided, throbbing, moderate or severe, worse with movement
- at least **one of two**: nausea or vomiting; dislike of **both** light and noise
- normal examination, at least 5 attacks

Names that exams like:

| Name | Meaning |
| Chronic migraine | 15 headache days a month or more, for over 3 months, 8 of them migraine |
| Status migrainosus | One attack longer than 72 hours |
| Migrainous infarction | Aura that stays, with an infarct on the scan |
| Hemiplegic migraine | Aura with weakness. Rare, often inherited |
| Brainstem aura | Vertigo, double vision, slurred speech |
| Aura without headache | The wave, but no pain |

"Low" and "high frequency" only say how often: under 15 headache days a month is **episodic**.`, b: ['**4 to 72 hours.**', 'Two of four: one-sided, throbbing, moderate or severe, worse with movement.', 'One of two: nausea or vomiting; light **and** noise.', '15 days a month for 3 months: **chronic**. Over 72 hours: **status migrainosus**.'], see: [['Migraine, drawn by a patient', 'fig:ha-draw-dark~A girl of 14 drew her migraine: light off, door closed, television down.'], ['Try it on ten patients', 'lab.html#headache/cases/iftar']], q: {q: 'A woman has headache on 20 days a month for five months. Ten of those days are typical migraine. What is this?', o: ['Chronic migraine', 'Status migrainosus', 'Episodic migraine', 'Tension-type headache'], a: 'Chronic migraine', w: 'At least 15 days a month for more than 3 months, at least 8 of them migraine.'}},
   {h: 'Migraine: treat it', v: {f: 'ha-gon', cap: 'Drawing: the injection points at the back of the head for an occipital nerve block. It is one of the treatments for a severe attack.'}, p: `**The attack:** early and in a full dose.

1. NSAID or paracetamol, with an antiemetic.
2. Not enough: a **triptan** (sumatriptan) when the pain starts.
3. Newer: gepants (ubrogepant, rimegepant) and lasmiditan.

**No triptan** with angina, a past stroke or TIA, or uncontrolled blood pressure. No opioids.

**Prevention** when attacks are frequent or disabling. Your slides say more than 1 to 2 a month. Guidelines today say about 4 migraine days a month, or fewer if they disable.

| Drug | Good for | Avoid in |
| Propranolol | High blood pressure | **Asthma** |
| Topiramate | Obesity | Pregnancy, stones |
| Amitriptyline | Poor sleep | Older people |
| Candesartan | High blood pressure | Pregnancy |
| CGRP antibodies | Others failed, or first choice | Little experience in pregnancy |
| Botulinum toxin | **Chronic** migraine only | |

! Before topiramate or valproate, ask every woman about pregnancy. Migraine **with aura**: no oestrogen pill, because of stroke.`, b: ['Attack: NSAID with an antiemetic, **early**. Then a **triptan**.', 'No triptan with **artery disease or stroke**.', 'Prevent: propranolol, topiramate, amitriptyline, candesartan, CGRP antibodies.', 'Asthma: no propranolol. Pregnancy: no topiramate or valproate.'], see: [['Triptan or not?', 'lab.html#headache/cases/daily'], ['Nerve block points', 'fig:ha-gon~Injection points at the back of the head: greater (inner) and lesser (outer) occipital nerve.'], ['Botulinum toxin points', 'fig:ha-botox~Drawing: injection points for botulinum toxin in chronic migraine (black dots).']], q: {q: 'A teacher has six migraine attacks a month. She has high blood pressure and no asthma. Which preventive fits best?', o: ['Propranolol', 'Sumatriptan', 'Ibuprofen', 'Oxygen'], a: 'Propranolol', w: 'It prevents migraine and lowers the pressure. Sumatriptan and ibuprofen treat the attack only.'}},
   {h: 'Cluster headache and its short relatives', v: {f: 'ha-sunct', cap: 'During an attack: the right eye is red and watering, and the lid is swollen. This patient has SUNCT. Cluster headache gives the same signs.'}, p: `Severe pain round **one eye**, with tears, a red eye, a blocked nose, a drooping lid or a small pupil on the **same side**. The patient cannot sit still. It wakes him at the same hour every night, for weeks. Then it is gone for months.

| Type | One attack | A day |
| **Cluster** | 15 to 180 minutes | Up to 8 |
| **Paroxysmal hemicrania** | 2 to 30 minutes | More than 5 |
| **SUNCT, SUNA** | 1 second to 10 minutes | Dozens |

- Cluster **attack**: high-flow **oxygen**, or sumatriptan under the skin.
- Cluster **prevention**: **verapamil**, with ECGs. Lithium is second.
- Paroxysmal hemicrania: **indometacin** stops it completely.

**Tension-type headache** is the plain one: both sides, pressing, mild, no vomiting, walking does not make it worse.`, b: ['One eye, [[red and watering::fig:ha-sunct~During an attack: red, watering eye and swollen lid.]], and the patient **walks about**.', 'Attack: **oxygen** or sumatriptan injection.', 'Prevention: **verapamil**.', 'Shorter and more often: paroxysmal hemicrania, **indometacin**.'], see: [['Eye in an attack', 'fig:ha-sunct~During an attack: red, watering eye and swollen lid.'], ['Night attacks: a patient', 'lab.html#headache/cases/night'], ['The likely clock', 'fig:ha-hypo~MRI slices with the parts of the hypothalamus coloured.']], q: {q: 'Pain round the left eye with tears, eight times a day, 15 minutes each, in a woman. Which drug stops it?', o: ['Indometacin', 'Verapamil', 'Carbamazepine', 'Propranolol'], a: 'Indometacin', w: 'Many short attacks a day: paroxysmal hemicrania. The full answer to indometacin proves it.'}},
   {h: 'Trigeminal neuralgia, high and low pressure', v: {f: 'ha-tnmri', cap: 'MRI: an artery touches and dents the right trigeminal nerve (CN5, left side of the picture) in a woman with pain on the right.'}, p: `**Trigeminal neuralgia.** Electric shocks in the face, for **seconds**, mostly in V2 or V3. Touch, chewing or cold wind sets them off. Usual cause: an [[artery on the nerve::fig:ha-tnmri~MRI: an artery dents the right trigeminal nerve.]] near the pons. Under 40, or on both sides: think of **MS** or a tumour. First drug: **carbamazepine**. Surgery moves the artery away.

**Idiopathic intracranial hypertension.** A young woman with obesity, daily headache, vision that greys out for seconds, [[swollen discs::fig:ha-papil~Papilloedema in both eyes.]], sometimes a sixth nerve palsy. The scan shows no mass and no clot. The opening pressure is high. The danger is **loss of the outer visual field**. Treatment: weight loss and acetazolamide.

**Low pressure.** Worse on standing, gone on lying flat, often after a lumbar puncture. [[The brain sags::fig:ha-sih~MRI with contrast: full pituitary, tight space before the brainstem, swollen veins.]]`, b: ['**Shocks for seconds** in the jaw or cheek: trigeminal neuralgia, [[an artery on the nerve::fig:ha-tnmri~MRI: an artery dents the right trigeminal nerve.]]. Carbamazepine.', 'Young, overweight, [[swollen discs::fig:ha-papil~Papilloedema in both eyes.]], normal scan: **IIH**. Save the vision.', 'Worse standing, better flat: [[low pressure::fig:ha-sih~MRI with contrast: full pituitary, tight space before the brainstem, swollen veins.]].'], see: [['Artery on the nerve', 'fig:ha-tnmri~MRI: an artery dents the right trigeminal nerve.'], ['Before and after surgery', 'fig:ha-tnop~Left: a loop of artery on the nerve. Right: the loop has been moved away.'], ['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.'], ['The sagging brain', 'fig:ha-sih~MRI with contrast: full pituitary, tight space before the brainstem, swollen veins.']]},
   {h: 'What the exams ask', v: {lab: 'headache/pics/airy', cap: 'Hubert Airy drew his own aura in 1870.'}, p: `| The story says | The answer is |
| Throbbing, 8 to 12 hours, vomiting, no warning | Migraine **without** aura |
| The same, after 15 minutes of visual change | Migraine **with** aura |
| Wakes at night, one eye, about an hour | Cluster: oxygen now, verapamil to prevent |
| Worst pain of her life, in seconds | Subarachnoid haemorrhage |
| Six weeks, worse in the morning, weak arm | Mass: secondary, progressive |
| New headache with loss of central vision | Secondary headache |
| Old, temple, jaw pain | Giant cell arteritis: ESR |
| Electric shocks in the jaw | Carbamazepine |

If the story has a focal sign, a visual field defect or a start in seconds, it is **never** "just migraine".`, see: [['Ten practice patients', 'lab.html#headache/cases/iftar'], ['History station', 'osce.html#history/headache']], b: ['8 to 12 hours, vomiting, no warning: **migraine without aura**.', 'Night, one eye, one hour: **cluster, verapamil**.', 'Seconds: **subarachnoid haemorrhage**.', 'A focal sign: **secondary headache**.']}],
  k: ['How long to the worst pain? Seconds mean blood until excluded.', 'Migraine lasts 4 to 72 hours and sends the patient to bed.', 'Triptan for the attack, propranolol and others to prevent. Never mix the two.', 'Cluster: oxygen for the attack, verapamil to prevent.', 'Typical migraine and a normal examination: no scan.'],
  x: [{q: 'A man of 45 has pain round the right eye every night for a week. Each attack lasts an hour and he walks about the room. What stops the attack?', o: ['High-flow oxygen by mask', 'Verapamil by mouth', 'Paracetamol by mouth', 'Indometacin by mouth'], a: 'High-flow oxygen by mask', w: 'This is cluster headache. Verapamil prevents the next attacks but does not stop this one.'}, {q: 'A woman of 24 with obesity has daily headache and swollen discs. MRI and venogram show no mass and no clot. What can she lose?', o: ['Her outer visual field', 'Her sense of smell', 'Her hearing', 'Her speech'], a: 'Her outer visual field', w: 'Long pressure on the optic nerves takes the outer field first. Check fields, not only sharpness.'}, {q: 'A woman of 30 has had typical migraine for ten years. The examination is normal and the attacks have not changed. Which test?', o: ['None', 'CT with contrast', 'MRI of the brain', 'EEG'], a: 'None', w: 'The history makes the diagnosis. A scan is for red flags or an abnormal examination.'}],
  r: [['ICHD-3. Cephalalgia 2018', 'https://doi.org/10.1177/0333102417738202'], ['AAN and AHS. Migraine prevention in adults. Neurology 2026', 'https://doi.org/10.1212/WNL.0000000000214881'], ['Migraine management in Saudi Arabia: an expert consensus. Neurosciences (Riyadh) 2025', 'https://doi.org/10.17712/nsj.2025.3.20240118'], ['Do et al. Red and orange flags for secondary headaches. Neurology 2019', 'https://doi.org/10.1212/WNL.0000000000006697']]},
 {t: 'Peripheral neuropathy', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Stroke', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Epilepsy', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Multiple sclerosis', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'CNS infection', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Parkinson disease', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Alzheimer disease and dementia', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Lumbar puncture and CSF', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1}]},
{n: 'Neurosurgery', d: 'Three college lectures, then brain tumours and bleeding vessels from the exam blueprint.', l: [
 {t: 'Paediatric neurosurgery', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'The spine', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Head trauma', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Brain tumours', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Subarachnoid haemorrhage and the vessels', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1}]},
{n: 'CNS pathology', d: 'What the tissue looks like, and why.', l: [
 {t: 'Pathology: injury and bleeding', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Pathology: infection, MS, degeneration', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Pathology: tumours', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1}]},
{n: 'CNS imaging', d: 'Which scan, and how to read it.', l: [
 {t: 'Imaging 1: which scan, normal anatomy, spine', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1},
 {t: 'Imaging 2: reading the common diseases', m: 1, g: ['This lecture is being written. Its questions are ready.'], s: [{h: 'Coming next', p: 'This lecture is being written. The questions below are ready.'}], k: [], x: [], r: [], soon: 1}]}]};
