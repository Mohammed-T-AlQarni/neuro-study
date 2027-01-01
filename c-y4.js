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

**Tension-type headache** is the plain one: both sides, pressing, mild, no vomiting, walking does not make it worse.`, b: ['One eye, [[red and watering::fig:ha-sunct~During an attack: red, watering eye and swollen lid.]], and the patient **walks about**.', 'Attack: **oxygen** or sumatriptan injection.', 'Prevention: **verapamil**.', 'Shorter and more often: paroxysmal hemicrania, **indometacin**.'], see: [['Eye in an attack', 'fig:ha-sunct~During an attack: red, watering eye and swollen lid.'], ['Night attacks: a patient', 'lab.html#headache/cases/night'], ['The likely clock', 'fig:ha-hypo~MRI slices with the parts of the hypothalamus coloured.']], q: {q: 'Pain round the left eye with tears, twelve times a day, 10 minutes each, in a woman. Which drug stops it?', o: ['Indometacin', 'Verapamil', 'Carbamazepine', 'Propranolol'], a: 'Indometacin', w: 'Many short attacks a day: paroxysmal hemicrania. The full answer to indometacin proves it.'}},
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
 {t: 'Peripheral neuropathy', m: 19, g: ['Describe a neuropathy by fibre, pattern and speed', 'Protect the numb diabetic foot and know the other diabetic forms', 'Recognise Guillain-Barré syndrome and watch the breathing first'], full: [['Peripheral nerve, 7 lectures', 'course.html#periph'], ['Neuropathies in depth, 5 lectures', 'course.html#neurop'], ['Numbness station', 'osce.html#history/numb']],
  s: [
   {h: 'Which fibre, which pattern, how fast?', v: {f: 'np-exam', cap: 'Five tests at the bedside. A ankle jerk, B 128 Hz fork, C temperature, D 10 g monofilament, E pin.'}, p: `Neuropathy has many causes. Always ask: **which one, and can it be reversed?**

| Fibre | The patient says | You test |
| Large sensory | Numb, unsteady in the dark | 128 Hz fork, joint position |
| Small | Burning feet | Pin, temperature |
| Motor | Weak, thin, cramps | Power, reflexes |
| Autonomic | Faints, gut, bladder | Blood pressure lying and standing |

It is a **lower motor neurone** problem: reflexes low, plantars down. Brisk reflexes do not fit.

**Pattern**

- **Many nerves:** even on both sides, [[feet before hands::periph.html#where/poly]].
- **One nerve:** carpal tunnel.
- **Mononeuritis multiplex:** one nerve, then another, uneven and often painful. Think of [[vasculitis::fig:np-vasc-art~A small artery beside a nerve. Its wall is inflamed and dying (arrows).]] or diabetes.

| Speed | Think of |
| Days to 4 weeks | Guillain-Barré, critical illness |
| Weeks to months | B12 or thiamine lack, drugs, cancer |
| Over 8 weeks | CIDP, the chronic form with lost myelin |
| Years | Diabetes, alcohol, kidney failure |
| Since youth | Charcot-Marie-Tooth |`, b: ['Four fibres: [[large sensory, small, motor::fig:np-exam~A ankle jerk, B 128 Hz fork, C temperature, D 10 g monofilament, E pin.]] and **autonomic**.', 'Lower motor neurone: reflexes down, plantars down.', 'Even, [[feet before hands::periph.html#where/poly]]: **polyneuropathy**.', 'One nerve after another: **mononeuritis multiplex**, think of [[vasculitis::fig:np-vasc-art~A small artery beside a nerve. Its wall is inflamed and dying (arrows).]].', 'Then ask how fast: days, months or years?'], see: [['Five bedside tests', 'fig:np-exam~A ankle jerk, B 128 Hz fork, C temperature, D 10 g monofilament, E pin.'], ['Vibration sense: film', 'osce.html#signs/deep'], ['Stocking and glove', 'periph.html#where/poly'], ['Inflamed artery', 'fig:np-vasc-art~A small artery beside a nerve. Its wall is inflamed and dying (arrows).'], ['Small fibres lost and normal', 'fig:np-ienf~Skin biopsy. Bottom: normal, thin fibres climb into the skin (arrows). Top: small fibre neuropathy, none are left.']], q: {q: 'A woman with asthma gets a right foot drop. Two weeks later her left hand is weak and numb. Both started with pain. Which pattern?', o: ['Mononeuritis multiplex', 'Length-dependent polyneuropathy', 'Autonomic neuropathy', 'Small fibre neuropathy'], a: 'Mononeuritis multiplex', w: 'Separate nerves, one after another. Asthma is a clue to vasculitis, and that is urgent.'}},
   {h: 'Nerve studies: axon or myelin?', v: {f: 'np-ncs-block', cap: 'Conduction block in a radial nerve. Top: shock far down the arm. Bottom: shock higher up, and the response almost vanishes.'}, p: `Shock a nerve and record the answer. The **size** counts axons. The **speed** tests myelin.

| | Axon lost | Myelin lost |
| Size (amplitude) | **Low** | Near normal |
| Speed | Near normal | **Slow** |
| Distal latency | Near normal | **Long** |
| Conduction block | No | **Yes** |
| Seen in | Diabetes, alcohol, drugs, critical illness | Guillain-Barré, CIDP, Charcot-Marie-Tooth 1 |
| Recovery | Slow, often not full | Often good |

**EMG** is a needle in the muscle. After [[nerve damage::lab.html#neurop/emg/nerve]] the units are large and few. In [[muscle disease::lab.html#neurop/emg/muscle]] they are small and many. **Repeated shocks** test the junction.

! Nerve studies see only **large, myelinated** fibres. In small fibre neuropathy they are normal.

**First blood tests:** glucose or HbA1c, B12, kidney, liver, thyroid, ESR, protein electrophoresis.`, b: ['**Size** counts axons. **Speed** tests myelin.', 'Diabetes, alcohol, drugs: low size. The [[axon dies::fig:np-teased~Single nerve fibres. Top (C): myelin in balls because the axon is dying. Bottom (D): a gap where only myelin is lost.]].', 'Guillain-Barré, CIDP: slow, late, [[blocked::fig:np-ncs-block~Conduction block in a radial nerve. The lower trace, from the higher shock, almost vanishes.]].', 'EMG in [[nerve damage::lab.html#neurop/emg/nerve]]: few large units. In [[muscle disease::lab.html#neurop/emg/muscle]]: many small ones.', 'Burning feet with normal studies: **small fibres**.'], see: [['Normal nerve, cut across', 'fig:np-nerve-normal~A normal sural nerve, cut across. Each dark ring is the myelin round one axon.'], ['Conduction block', 'fig:np-ncs-block~Conduction block in a radial nerve. The lower trace, from the higher shock, almost vanishes.'], ['Response spread out', 'fig:np-ncs-disp~Median nerve. The lower response, from the higher shock, is late, low and wide: myelin is lost unevenly.'], ['Dying axon, lost myelin', 'fig:np-teased~Single nerve fibres. Top (C): myelin in balls because the axon is dying. Bottom (D): a gap where only myelin is lost.'], ['EMG: healthy', 'lab.html#neurop/emg/healthy'], ['EMG: nerve damage', 'lab.html#neurop/emg/nerve'], ['EMG: muscle disease', 'lab.html#neurop/emg/muscle']], q: {q: 'After six cycles of chemotherapy a man has numb feet. Nerve studies show small responses at nearly normal speed. What is damaged?', o: ['The axons', 'The myelin', 'The junction', 'The muscle'], a: 'The axons', w: 'Fewer axons give a smaller response. The axons that are left still conduct at normal speed.'}},
   {h: 'Diabetes: the numb foot', v: {f: 'np-ulcer', cap: 'A painless ulcer with a rim of hard skin under the big toe, where the load is greatest.'}, p: `The commonest neuropathy of all: **even on both sides, feet first, mostly sensory, axonal**.

**Why?** Glucose turns into sorbitol in the Schwann cells and harms all nerves alike. Small vessels of the nerve also [[close::fig:np-diab-nerve~Diabetic nerve: few myelinated fibres, small groups that grow back (black arrows), vessels with thick walls (open arrows).]], which can hit a single nerve.

**Early:** no complaint, lost vibration and pin. **Late:** "walking on cotton wool", falls when the eyes close to wash the face, numb hands.

| Danger | Clue |
| **Neuropathic ulcer** | No pain, at a pressure point, **good pulses** |
| **Charcot foot** | Hot, swollen, out of shape, hardly painful |

**Screen** type 2 at diagnosis and type 1 after 5 years, then every year: [[10 g monofilament::fig:np-monofil~Press until the nylon bends, eyes closed. Not felt means that protective sensation is lost.]], fork, skin, pulses. Teach: look at the soles daily, never walk barefoot.

! Hot, swollen, numb foot without a wound: think of [[Charcot::fig:np-charcot-ct~CT of a late Charcot foot: the midfoot has broken and collapsed.]]. No weight on it from today.`, b: ['Even, feet first, sensory, **axonal**. The commonest neuropathy.', 'He falls when he washes his face: [[position sense::osce.html#signs/romberg]] is gone.', 'The [[10 g monofilament::fig:np-monofil~Press until the nylon bends, eyes closed. Not felt means that protective sensation is lost.]] tests protective sensation.', 'No pain, good pulses: [[neuropathic ulcer::fig:np-ulcer~A painless ulcer with a rim of hard skin under the big toe, where the load is greatest.]].', 'Hot, swollen, hardly painful: [[Charcot foot::fig:np-charcot-ct~CT of a late Charcot foot: the midfoot has broken and collapsed.]]. No weight on it.'], see: [['Painless ulcer', 'fig:np-ulcer~A painless ulcer with a rim of hard skin under the big toe, where the load is greatest.'], ['10 g monofilament', 'fig:np-monofil~Press until the nylon bends, eyes closed. Not felt means that protective sensation is lost.'], ['Charcot foot on CT', 'fig:np-charcot-ct~CT of a late Charcot foot: the midfoot has broken and collapsed.'], ['Charcot feet', 'fig:np-charcot-feet~Late Charcot feet: broad and twisted, with small wounds.'], ['Diabetic nerve', 'fig:np-diab-nerve~Diabetic nerve: few myelinated fibres, small groups that grow back (black arrows), vessels with thick walls (open arrows).'], ['A patient: hot swollen foot', 'lab.html#neurop/cases/c3']]},
   {h: 'Diabetes: the other forms', v: {lab: 'neurop/pics/ccm', cap: 'Small nerve fibres in the cornea: healthy (A) and with diabetic neuropathy (B). Small fibres carry pain and run the autonomic system.'}, p: `| The story | The name | Remember |
| Burning shins weeks after starting insulin, cannot bear the sheet | **Acute painful neuropathy** | Keep good control. Settles in 3 to 12 months |
| Painful, wasted thigh, [[knee jerk::periph.html#atlas/Femoral]] lost | **Diabetic amyotrophy** | Exclude a root or a mass by MRI |
| Drooping lid, eye down and out, **normal pupil** | [[Third nerve::anat.html#body/cn/tr:CNIII]] ischaemia | Large pupil: compression |
| Dizzy on standing | **Autonomic** | Rise slowly, stockings, then fludrocortisone or midodrine |
| Vomits old food, diarrhoea at night, fast fixed pulse | **Autonomic** | Prokinetic; antibiotics if bacteria overgrow |

**Why is the pupil spared?** Its fibres run on the outside of the nerve. Blocked small vessels harm the centre. An aneurysm presses on the outside.

**Nerve pain:** duloxetine, amitriptyline, pregabalin or gabapentin. On the skin: capsaicin or lidocaine. Avoid opioids.

Your slides say: keep glucose close to normal. Today we add: not too fast. A large fall of HbA1c within three months can itself [[start nerve pain::lab.html#neurop/cases/c2]].`, b: ['Burning legs soon after insulin: **acute painful neuropathy**. It settles.', 'Painful thin thigh, lost [[knee jerk::periph.html#atlas/Femoral]]: **amyotrophy**.', '[[Third nerve palsy::osce.html#signs/iii]] with a **normal pupil**: diabetes. Large pupil: aneurysm until excluded.', 'Falls on standing, vomiting, diarrhoea at night: **autonomic**.', 'Pain: duloxetine, amitriptyline, pregabalin, gabapentin.'], see: [['Femoral nerve, knee jerk', 'periph.html#atlas/Femoral'], ['Third nerve palsy', 'osce.html#signs/iii'], ['Third nerve in 3D', 'anat.html#body/cn/tr:CNIII'], ['A patient: glucose fell fast', 'lab.html#neurop/cases/c2'], ['History station', 'osce.html#history/numb/dpn']], q: {q: 'A man with diabetes wakes with a drooping right lid. The eye points down and out, and the pupil is large and does not react. What first?', o: ['Urgent vessel imaging', 'Tighter glucose control', 'Pregabalin at night', 'Review in 3 months'], a: 'Urgent vessel imaging', w: 'Diabetes usually spares the pupil. A large pupil means pressure from outside, for example an aneurysm.'}},
   {h: 'Guillain-Barré: recognise it', v: {f: 'np-ncs-block', cap: 'Conduction block: the lower trace, from the higher shock, almost vanishes. Lost myelin does this. The patient had multifocal motor neuropathy; Guillain-Barré can look the same.'}, p: `**The story:** diarrhoea or a chest infection, then 1 to 3 weeks later weakness that climbs from the legs over **days**. Tingling, back pain, often a weak face on both sides. **Reflexes are gone.** The worst point comes within 2 to 4 weeks.

**Why:** antibodies against the germ also attack the nerve (molecular mimicry). Classic trigger: *Campylobacter*. Also CMV, EBV and *Mycoplasma*.

| Form | Clue |
| AIDP | Myelin. The usual form |
| AMAN, AMSAN | Axon. After *Campylobacter*, GM1 antibodies |
| **Miller Fisher** | Eyes do not move, ataxia, no reflexes: **anti-GQ1b** |

**Proof:** the diagnosis is clinical. CSF shows **high protein with normal cells**, often only after the first week. Nerve studies show slowing and [[block::fig:np-ncs-block~Conduction block: the lower trace, from the higher shock, almost vanishes.]].

! Sensory level, bladder failure at the start or brisk reflexes: it is the **cord**. [[MRI now::lab.html#cordem/pics/mets]].

Still worse after **8 weeks**? Call it CIDP.`, b: ['Diarrhoea, two weeks, then weakness [[climbs from the legs::osce.html#history/weak/gbs]].', '**No reflexes.** Tingling, back pain, weak face on both sides.', 'CSF: **high protein, normal cells**, after the first week.', 'Eyes, ataxia, no reflexes: **Miller Fisher, anti-GQ1b**.', 'Sensory level or bladder: [[the cord::lab.html#cordem/pics/mets]]. MRI now.'], see: [['History station', 'osce.html#history/weak/gbs'], ['The ten steps', 'fig:gbs10~The ten steps of the international guideline.'], ['Conduction block', 'fig:np-ncs-block~Conduction block: the lower trace, from the higher shock, almost vanishes.'], ['The trap: pressed cord', 'lab.html#cordem/pics/mets']], q: {q: 'Weak legs for four days, no reflexes, tingling toes. The CSF protein on day 4 is normal. What do you conclude?', o: ['Still Guillain-Barré', 'Transverse myelitis', 'Myasthenia gravis', 'Polymyositis'], a: 'Still Guillain-Barré', w: 'The protein often rises only in the second week. Decide on the story and the signs.'}},
   {h: 'Guillain-Barré: breathing first, then treat', v: {f: 'gbs10', cap: 'Look at step 3, when to go to the ICU, and step 5, the two treatments.'}, p: `About one in five needs a ventilator, and may not look breathless.

**Measure vital capacity and inspiratory force** every few hours. Saturation falls too late.

**ICU now** if one of these is true:

- vital capacity under **20 mL/kg**, or falling by 30%
- weak cough, trouble swallowing, saliva in the mouth
- pulse and pressure swing
- weakness climbs fast

**Then treat**, best within 2 weeks: **IVIg** 0.4 g/kg a day for 5 days **or plasma exchange**. They work equally well. **Not both. No steroids.** Add heparin and stockings against clots, and pain relief.

- Your slides say: check **IgA** before IVIg. That is the exam answer. Real IgA reactions are rare, so many hospitals do not wait for it.
- Your slides say: it does not come back. The guideline says it does in 2 to 5%.

**Outcome:** 60 to 80% walk alone after six months. Your slides give 5 to 8% deaths.`, b: ['Repeat **vital capacity and inspiratory force**, not only saturation.', 'Under **20 mL/kg**, saliva pooling or unstable pulse: [[ICU first::fig:gbs10~Step 3: when to admit to the ICU. Step 5: the two treatments.]].', 'Then **IVIg or plasma exchange**. Never both, never steroids.', 'Exam answer before IVIg: **IgA**.'], see: [['ICU and treatment steps', 'fig:gbs10~Step 3: when to admit to the ICU. Step 5: the two treatments.'], ['Ask about breathing', 'osce.html#history/weak/gbs']], q: {q: 'A man with Guillain-Barré syndrome has a vital capacity of 15 mL/kg and chokes on water. Saturation is 97%. What now?', o: ['Move him to the ICU', 'Start IVIg on the ward', 'Repeat the saturation', 'Give prednisolone'], a: 'Move him to the ICU', w: 'He is close to respiratory failure. IVIg follows, but the airway comes first.'}},
   {h: 'Trapped nerve, junction or muscle?', v: {img: 'img/pn_ulimb_cut.svg', cap: 'Skin areas of the arm nerves, front and back. Find the median area (thumb to middle finger) and the ulnar area (little finger).', src: 'Gray\'s Anatomy (1918), vectorised by Fred the Oyster. Public domain'}, p: `| The story | The place |
| Night tingling of thumb to middle finger, shakes the hand; pregnancy, thyroid | [[Median nerve::periph.html#atlas/Median]], carpal tunnel |
| Numb little finger, weak finger spreading | [[Ulnar nerve::periph.html#atlas/Ulnar]] at the elbow |
| Wrist drop after sleeping on the arm | [[Radial nerve::periph.html#atlas/Radial]] |
| Foot drop after crossing the legs | [[Common fibular nerve::periph.html#atlas/Common fibular]] |
| Drooping lids, double vision, worse in the evening | **Junction: myasthenia** |
| Cannot climb stairs, high CK, normal feeling | **Muscle** |

Carpal tunnel: bend the wrists to bring it on (Phalen). Start with a **night splint**.

**Myasthenia.** Pupils, feeling and reflexes are normal.

- **Tests:** AChR antibodies, then EMG with [[repeated shocks::fig:rns-dec~Repeated shocks: the response shrinks. Here a heart drug, cibenzoline, had weakened the junction. Myasthenia gives the same fall.]]. **Single-fibre EMG** is the most sensitive. **CT chest** in everyone, for a thymoma.
- **Treat:** pyridostigmine for symptoms, then steroids or azathioprine. **Thymectomy** for any thymoma, and for adults up to about 65 with AChR-positive general disease.
- **Crisis:** breathing or swallowing fails. The commonest trigger is **infection**. Avoid aminoglycosides, macrolides, fluoroquinolones and magnesium.

High CK, inflamed muscle, no rash: the key says **polymyositis**. Today this is rare, and other forms must be excluded first.`, b: ['Night tingling, shakes the hand: [[median nerve::periph.html#atlas/Median]] in the carpal tunnel.', 'Wrist drop: [[radial::periph.html#atlas/Radial]]. Foot drop: [[common fibular::periph.html#atlas/Common fibular]].', '[[Drooping lids::fig:ice~Drooping lid (A), two minutes of ice (B), improved lid (C): the ice pack test.]], worse in the evening: **myasthenia**.', 'Most sensitive test: **single-fibre EMG**. Everyone gets a CT chest.', 'Crisis: look for **infection**, measure vital capacity.'], see: [['Median nerve', 'periph.html#atlas/Median'], ['Phalen test', 'osce.html#signs/phalen'], ['Ulnar nerve', 'periph.html#atlas/Ulnar'], ['Radial nerve', 'periph.html#atlas/Radial'], ['Common fibular nerve', 'periph.html#atlas/Common fibular'], ['Foot drop gait', 'osce.html#signs/gstep']], q: {q: 'A woman has drooping lids and double vision every evening. Feeling and reflexes are normal. The AChR test is positive. Which scan does she need?', o: ['CT of the chest', 'MRI of the neck', 'Ultrasound of the arm', 'CT of the sinuses'], a: 'CT of the chest', w: 'About 10 to 15% have a thymoma, and it should be removed.'}},
   {h: 'What the exams ask', v: {f: 'np-ulcer', cap: 'Painless, at a pressure point, with good pulses: a neuropathic ulcer.'}, p: `| The story says | The answer is |
| Infection, then climbing weakness, no reflexes | Guillain-Barré |
| Best monitoring | Vital capacity, inspiratory force |
| FVC 17 mL/kg | ICU, before IVIg |
| Three weeks ventilated, sepsis, limp, no reflexes | Critical illness neuropathy |
| Diabetes, painful thin thigh | Amyotrophy |
| Numb, hot, misshapen foot | Charcot |
| Several nerves, one by one | Mononeuritis multiplex |
| Pregnant, tingling thumb at night | Carpal tunnel |
| Does **not** fit polyneuropathy | Brisk reflexes |
| Two months after sleeve surgery, painful hands and feet | Key: B12 |

B12 stores last for years, so early after surgery give **thiamine** at once as well.

The commonest trap: IVIg looks right, but the vital capacity is low. **ICU comes first.**`, see: [['Pattern finder', 'lab.html#neurop/find'], ['Eight practice patients', 'lab.html#neurop/cases/c1'], ['Twelve localisation cases', 'periph.html#cases']], b: ['Climbing weakness, no reflexes: **Guillain-Barré**. Vital capacity.', 'Long ICU stay, limp, cannot leave the ventilator: **critical illness neuropathy**.', 'Diabetes: thigh is **amyotrophy**, standing is **autonomic**, foot is [[Charcot::fig:np-charcot-feet~Late Charcot feet: broad and twisted, with small wounds.]].', 'After stomach surgery: B12 in the key, **thiamine first** in real life.']}],
  k: ['Reflexes down. Brisk reflexes mean the brain or the cord.', 'Low size: axon. Slow or blocked: myelin.', 'The numb diabetic foot does not complain. Look at it every year.', 'Guillain-Barré: vital capacity first, then IVIg or plasma exchange, no steroids.', 'Weak with normal feeling: think of the junction or the muscle.'],
  x: [{q: 'A man of 30 has double vision and walks like a drunk one week after a cold. His eyes hardly move and all reflexes are absent. Power is normal. Which antibody?', o: ['Anti-GQ1b', 'Anti-GM1', 'Anti-AChR', 'Anti-GAD65'], a: 'Anti-GQ1b', w: 'Eyes, ataxia and lost reflexes: Miller Fisher syndrome.'}, {q: 'A woman of 50 has burning soles and cannot feel heat. Reflexes and nerve studies are normal. Why are the studies normal?', o: ['They record only large fibres', 'The pain comes from the brain', 'They were done too early', 'The muscle is healthy'], a: 'They record only large fibres', w: 'This is small fibre neuropathy. Look for diabetes first. A skin biopsy can prove it.'}, {q: 'A man has had diabetes for 20 years. Pressure is 135/80 lying and 100/60 standing. He rises slowly and wears stockings, and he still faints. Which drug helps?', o: ['Fludrocortisone', 'Duloxetine', 'Amitriptyline', 'Tetracycline'], a: 'Fludrocortisone', w: 'Autonomic neuropathy. Midodrine is the other choice. Amitriptyline can make the fall worse.'}],
  r: [['Leonhard et al. Guillain-Barré syndrome in ten steps. Nat Rev Neurol 2019', 'https://doi.org/10.1038/s41582-019-0250-9'], ['American Diabetes Association. Neuropathy and foot care: Standards of Care 2026', 'https://doi.org/10.2337/dc26-S012'], ['Generalised myasthenia with AChR antibodies: guidance for treatment', 'https://doi.org/10.1111/ene.16229'], ['Neurological complications after bariatric surgery. Review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10564007']]},
 {t: 'Stroke', m: 20, g: ['Name the blocked artery from the signs, then prove it on the scan', 'Run the first hour: CT, CT angiography, thrombolysis, thrombectomy', 'Know the blood pressure limits and how to prevent the next stroke'], full: [['Stroke course, 9 lectures', 'course.html#stroke'], ['Eight real stroke scans', 'stroke.html#scans'], ['Vertigo: ear or stroke', 'course.html#vertigo/3']],
  s: [
   {h: 'Is it a stroke, and is there blood?', v: {f: 'ich', cap: 'CT without contrast. Fresh blood is bright: a haemorrhage in the left basal ganglia. The left of the patient is on the right of the picture.'}, p: `A stroke is a **sudden** loss of function because a vessel blocks or bursts. Most are ischaemic. Only a scan tells which one.

**Against stroke:** worse over months, gone in seconds, or a pattern that fits no artery. Check **glucose** first: a low value can copy any stroke.

**TIA:** the deficit goes away **and** the scan shows no infarct. It is an emergency: the risk of stroke is highest in the next two days.

| Scan | Shows |
| **Plain CT, first** | Blood is [[bright::fig:ich~Fresh blood is bright: a haemorrhage in the left basal ganglia.]]. An infarct turns dark after hours |
| Early CT signs | Normal, or lost grey-white border, or a [[bright artery::fig:mca-dense~Plain CT. The thin bright line in front, on the right of the picture, is clot in the left middle cerebral artery.]] |
| **Diffusion MRI** | Best for a new infarct: bright within minutes, and [[dark on ADC::scan:lmca/adc]] |

About 1.9 million neurons die each minute while a large artery is blocked.`, b: ['Sudden loss of function from a vessel: **blocked or burst**.', 'First test, always: **CT without contrast**. [[Blood is bright::fig:ich~Fresh blood is bright: a haemorrhage in the left basal ganglia.]].', 'Early CT can be normal, or show [[the clot itself::fig:mca-dense~Plain CT. The thin bright line in front, on the right of the picture, is clot in the left middle cerebral artery.]].', 'Best test for a new infarct: [[diffusion MRI::scan:lmca]].', '**TIA:** signs gone and no infarct on the scan.'], see: [['Blood on CT', 'fig:ich~Fresh blood is bright: a haemorrhage in the left basal ganglia.'], ['Clot in the artery on CT', 'fig:mca-dense~Plain CT. The thin bright line in front, on the right of the picture, is clot in the left middle cerebral artery.'], ['New infarct on DWI', 'scan:lmca'], ['The same infarct on ADC', 'scan:lmca/adc'], ['History station', 'osce.html#history/weak/stroke']], q: {q: 'A man of 70 cannot speak or move his right arm. It began 50 minutes ago. Glucose is normal. What next?', o: ['CT without contrast', 'Aspirin by mouth', 'Alteplase at once', 'Diffusion MRI only'], a: 'CT without contrast', w: 'Blood must be excluded before any drug. A normal early CT does not argue against a stroke.'}},
   {h: 'The front: which artery?', v: {f: 'os-homun', cap: 'Drawing of the body map in the sensory strip. The leg lies on the inner surface (ACA). Face and arm lie on the outer surface (MCA). The motor strip just in front has the same order.'}, p: `The left brain runs the right body. The map explains the rest: **leg inside, face and arm outside**.

| Artery | Signs on the opposite side, and more |
| [[ACA::scan:aca]] | **Leg** weaker than arm, incontinence, no drive |
| [[MCA, whole::scan:lmca]] | **Face and arm**, field loss, eyes to the lesion, aphasia or neglect |
| MCA, upper branch | Face and arm, Broca aphasia |
| [[MCA, lower branch::scan:rmca]] | Wernicke aphasia or neglect, field loss, little weakness |
| [[PCA::scan:pca]] | **Vision:** half of the field |
| Carotid | MCA picture. Earlier, one eye dark for minutes, on the side of the artery |

Aphasia, neglect, gaze deviation or field loss mean cortex: think of a **large artery**.

**Lacune:** a small deep infarct with **no** cortical signs, from high blood pressure or diabetes.

| Lacune | Place |
| Pure motor: face, arm and leg alike | [[Posterior limb of the capsule::anat.html#paths/cst/1]] |
| Pure sensory | [[Thalamus::anat.html#body/deep/dp:thalamus_L]] |
| Slurred speech and clumsy hand | Pons |`, b: ['Left brain, right body. **Leg inside, face and arm outside.**', '**Leg:** [[anterior cerebral artery::scan:aca]].', '**Face, arm, speech:** [[left middle cerebral artery::scan:lmca]].', '**Neglect:** [[right middle cerebral artery::scan:rmca]].', '**Vision only:** [[posterior cerebral artery::scan:pca]].', 'Face, arm and leg alike, nothing else: [[lacune::scan:lac]] in the internal capsule.'], see: [['ACA on DWI', 'scan:aca'], ['Left MCA on DWI', 'scan:lmca'], ['Right MCA on DWI', 'scan:rmca'], ['PCA on DWI', 'scan:pca'], ['Lacune on DWI', 'scan:lac'], ['Leg area in 3D', 'anat.html#body/brain/cx:L:Paracentral']], q: {q: 'A woman with high blood pressure wakes with equal weakness of the left face, arm and leg. Speech, vision and attention are normal. Where is the infarct?', o: ['Right internal capsule', 'Right motor cortex', 'Right thalamus', 'Left internal capsule'], a: 'Right internal capsule', w: 'Face, arm and leg together, with no cortical sign: the fibres are packed tightly in the capsule.'}},
   {h: 'Speech, neglect, vision, gaze', v: {f: 'os-lang', cap: 'Drawing of the left hemisphere: Broca area in front, Wernicke area behind, and the bundle that joins them.'}, p: `**Aphasia** is a fault of language. **Dysarthria** is only bad pronunciation: words, reading and writing are correct.

| Aphasia | Speech | Understanding |
| [[Broca::osce.html#signs/broca]] | Broken, with effort | Good |
| [[Wernicke::osce.html#signs/wern]] | Fluent, empty | **Lost** |
| Conduction | Fluent, **cannot repeat** | Good |
| Global | Almost none | Lost |

**Neglect:** ignores the left, copies only the right half of a drawing. Lesion: [[right parietal lobe::anat.html#body/brain/cx:R:Inferior Parietal]].

| Field loss | Lesion |
| One eye | Optic nerve of that eye |
| Both outer halves | Chiasm |
| Same half in both eyes | Behind the chiasm, opposite side |
| Same **upper** quarter | Temporal lobe, [[Meyer loop::anat.html#body/white/tr:OR]] |
| Same **lower** quarter | Parietal lobe |
| Same half, centre spared | [[Visual cortex::anat.html#body/brain/cx:L:Pericalcarine]], PCA |

**Gaze.** Hemisphere infarct: the eyes look **at the lesion**. Pons: they look at the **weak side**. Seizure: away from the focus.`, b: ['[[Broca::osce.html#signs/broca]]: broken speech, understands.', '[[Wernicke::osce.html#signs/wern]]: fluent nonsense, does not understand.', 'Draws only the right half: **neglect**, [[right parietal lobe::scan:rmca]].', 'Same half lost in both eyes: [[behind the chiasm::anat.html#paths/opt]], other side.', 'Infarct: eyes look at the lesion. Pons: at the weak side.'], see: [['Broca aphasia: film', 'osce.html#signs/broca'], ['Wernicke aphasia: film', 'osce.html#signs/wern'], ['Extinction: film', 'osce.html#signs/extinct'], ['Hemianopia', 'osce.html#signs/hemi'], ['Visual pathway in 3D', 'anat.html#paths/opt'], ['Frontal eye field in 3D', 'anat.html#body/brain/cx:L:Caudal Middle Frontal']], q: {q: 'The right arm is weak and the eyes look to the left. The patient does not speak. Where is the infarct?', o: ['Left frontal lobe', 'Right frontal lobe', 'Left pons', 'Right occipital lobe'], a: 'Left frontal lobe', w: 'The eyes look toward the damaged hemisphere, away from the weak side.'}},
   {h: 'The back: brainstem, cerebellum, dizziness', v: {bs: [33, ['py', 'ml', '12N', 'Sp5', 'Amb', 'icp']], cap: 'The upper medulla. Near the midline: pyramid, position sense, tongue nucleus. At the side: face pain, swallowing, cerebellar fibres.'}, p: `**Crossed signs mean brainstem:** a cranial nerve on the side of the lesion, arm and leg on the other side. The nerve gives the level.

| Nerve | Level | Example |
| III, IV | Midbrain | [[Weber::stroke.html#syndromes/weber]]: eye down and out, other side weak |
| V to VIII | Pons | Left face, right limbs: [[left pons::scan:pons]] |
| IX to XII | Medulla | Tongue turns **to the lesion**, other side weak: [[medial::stroke.html#syndromes/medmed]] |

**Lateral medulla (PICA):** vertigo, hoarse voice, choking, ataxia and Horner on the same side. Pain and temperature are lost on that side of the face and on the **other** side of the body. **No weakness.**

**Locked-in:** awake, only the eyes move up and down. Both sides of the [[front of the pons::stroke.html#syndromes/lis]].

**Cerebellum:** ataxia, intention tremor, nystagmus, slurred speech, limbs on the **same side**. Brisk reflexes do not belong to it.

**Ear or brain?** [[Seconds of spinning::osce.html#signs/dixh]] on turning in bed, Dix-Hallpike positive: BPPV. Treat with [[Epley::fig:vt-epley~The Epley manoeuvre drawn for a left ear. The black dot in the small drawings is the crystals.]]. Vertigo that goes on and on: a **normal** head impulse, nystagmus that changes direction or a skew of the eyes means **stroke**.

! Drowsy after a cerebellar infarct: swelling. CT and a neurosurgeon now.`, b: ['Face on one side, limbs on the other: **brainstem**. The nerve gives the level.', 'Hoarse, choking, Horner, no weakness: [[lateral medulla::stroke.html#syndromes/latmed]].', 'Awake, only vertical eye movement: [[both sides of the pons::stroke.html#syndromes/lis]].', '[[Cerebellum::scan:cereb]]: cannot walk, vomits.', 'Seconds of spinning in bed: BPPV, [[Epley::fig:vt-epley~The Epley manoeuvre drawn for a left ear. The black dot in the small drawings is the crystals.]].'], see: [['Lateral medulla', 'stroke.html#syndromes/latmed'], ['Medial medulla', 'stroke.html#syndromes/medmed'], ['Pons on DWI', 'scan:pons'], ['Cerebellum on DWI', 'scan:cereb'], ['Dix-Hallpike: film', 'osce.html#signs/dixh'], ['Head impulse in a stroke', 'lab.html#vertigo/eyes/hitn']], q: {q: 'The tongue turns to the right, and the left arm and leg are weak. Where is the lesion?', o: ['Right medial medulla', 'Left medial medulla', 'Right lateral medulla', 'Right midbrain'], a: 'Right medial medulla', w: 'The tongue points to the lesion in the medulla. The pyramid next to it runs to the other side.'}},
   {h: 'The first hour: open the artery', v: {f: 'evt', cap: 'Sudden right hemiplegia and aphasia. The left MCA trunk is blocked (arrows in b and c) and open again after thrombectomy (d).'}, p: `1. Time **last seen well**, glucose, blood pressure.
2. **CT without contrast:** no blood.
3. **Thrombolysis** if the deficit disables and the time is under **4.5 hours**: tenecteplase or alteplase.
4. **CT angiography** of head and neck at once. Aphasia, neglect or gaze deviation point to a large artery. Neither step waits for the other.
5. Large artery blocked: **thrombectomy**, up to **24 hours** in selected patients.

**No thrombolysis if**

- any blood on CT, or active bleeding
- pressure stays **above 185/110** in spite of treatment
- platelets **under 100,000**, INR **above 1.7**
- full-dose low molecular weight heparin in the last 24 hours

**Apixaban or a relative within 48 hours:** your slides exclude these patients. The 2026 American guideline says decide case by case. Thrombectomy is still possible.

Later than 4.5 hours, or on waking: [[MRI or perfusion::fig:ctp~CT perfusion. Purple: tissue already lost, 48 mL. Green: slow flow, 128 mL. The difference can still be saved.]] can select some patients.

**After thrombolysis:** no aspirin or heparin for 24 hours. Test swallowing before any food.`, b: ['**Last seen well**, glucose, pressure. Then CT.', 'No blood, under **4.5 hours**: thrombolysis.', 'CT angiography at once: is a [[large artery blocked::fig:evt~The left MCA trunk is blocked (arrows in b and c) and open again after thrombectomy (d).]]?', 'Then **thrombectomy**, up to **24 hours** in selected patients.', 'Stop signs: blood, platelets under 100,000, INR above 1.7.'], see: [['Blocked and opened again', 'fig:evt~The left MCA trunk is blocked (arrows in b and c) and open again after thrombectomy (d).'], ['Lost and still alive', 'fig:ctp~CT perfusion. Purple: tissue already lost, 48 mL. Green: slow flow, 128 mL. The difference can still be saved.'], ['Ten CT regions (ASPECTS)', 'fig:aspects~ASPECTS: ten regions of the MCA territory on two slices.'], ['Basilar artery opened', 'fig:basilar-evt~The basilar artery stops halfway (a), the catheter reaches the clot (b), flow returns (c).'], ['NIHSS calculator', 'stroke.html#exam/nihss']], q: {q: 'A man was last seen well 9 hours ago. He has left hemiplegia and neglect, a small infarct on CT and a blocked right MCA trunk. Which treatment?', o: ['Mechanical thrombectomy', 'Alteplase alone', 'Heparin infusion', 'Two antiplatelets'], a: 'Mechanical thrombectomy', w: 'The time for routine thrombolysis is over. A large artery with a small infarct can be opened up to 24 hours.'}},
   {h: 'Blood pressure limits and the bleed', v: {f: 'ich-grow', cap: 'The same patient: 118 mL of blood on arrival (A), 160 mL three hours later (D). Red arrow in C: contrast leaks into the clot, the spot sign.'}, p: `| Situation | Blood pressure |
| Infarct, no reperfusion treatment | Leave it, unless above **220/120** |
| Before thrombolysis | Below **185/110** |
| For 24 hours after | Below **180/105** |
| Haemorrhage | Systolic **130 to 140** |

Too high? Labetalol or nicardipine, **then** thrombolysis.

**Haemorrhage.** Headache, vomiting, drowsiness and a deficit. From high pressure: deep, most often [[the putamen::anat.html#body/deep/dp:putamen_L]], then thalamus, pons, cerebellum. Near the surface in an old person: amyloid.

1. Systolic to **130 to 140** within an hour, smoothly, with an infusion. Above 220: slower.
2. Reverse the blood thinner. **Warfarin:** prothrombin complex (PCC) and vitamin K. **Heparin:** protamine. **Dabigatran:** idarucizumab. **Apixaban:** PCC.
3. Neurosurgeon for hydrocephalus or the cerebellum. **No steroids.**

Older exam keys say "about 140". The guideline of December 2026 says 130 to 140. Older keys also name **andexanet** for apixaban. It left the US market in December 2025 because of clots.

**Subarachnoid haemorrhage.** Worst headache within seconds, stiff neck. CT. If it shows [[blood::fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B, red arrows).]]: CT angiography. If it is normal, above all after 6 hours: **lumbar puncture**. Close the aneurysm within 24 hours. **Nimodipine** for 21 days, against the harm of [[vasospasm::fig:spasm~An aneurysm (A, B) and later a narrow artery from vasospasm (C, arrow).]], about day 3 to 14.`, b: ['Four limits: **220/120, 185/110, 180/105, and systolic 130 to 140**.', 'High pressure bleeds deep: [[the putamen first::fig:ich~A haemorrhage in the left basal ganglia.]].', '[[The bleed grows::fig:ich-grow~118 mL of blood on arrival (A), 160 mL three hours later (D). Red arrow: the spot sign.]]. Contrast in the clot is the **spot sign**.', 'Warfarin: **PCC and vitamin K**. Heparin: protamine.', 'Thunderclap: CT. [[Blood::fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B, red arrows).]]: CT angiography. No blood: lumbar puncture.'], see: [['Bleed in the basal ganglia', 'fig:ich~A haemorrhage in the left basal ganglia.'], ['The bleed grows', 'fig:ich-grow~118 mL of blood on arrival (A), 160 mL three hours later (D). Red arrow: the spot sign.'], ['Subarachnoid blood', 'fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B, red arrows).'], ['Scroll a CT with blood', 'lab.html#trauma/ct/ct378/11/0/1'], ['Narrow artery, vasospasm', 'fig:spasm~An aneurysm (A, B) and later a narrow artery from vasospasm (C, arrow).'], ['Putamen in 3D', 'anat.html#body/deep/dp:putamen_L']], q: {q: 'A woman has a deep haemorrhage and a pressure of 210/110. What is the target for the systolic pressure?', o: ['130 to 140', '100 to 110', '170 to 180', 'Leave it at 210'], a: '130 to 140', w: 'This limits growth of the clot. Below 130 can do harm.'}},
   {h: 'Find the cause, prevent the next one', v: {f: 'af-ecg', cap: 'Atrial fibrillation: irregular beats (black arrows) and no P waves (blue arrows). This finding changes the drug.'}, p: `**Five causes (TOAST):** large artery, heart, small vessel, other known cause (dissection, clotting disorder), unknown.

**Tests:** ECG and a long rhythm recording, echo, imaging of the neck arteries, HbA1c, lipids. Young patient: also a clotting screen.

| Cause | Prevention |
| [[Atrial fibrillation::fig:af-ecg~Irregular beats (black arrows) and no P waves (blue arrows).]] | **Apixaban** or a relative |
| Mechanical valve, tight mitral stenosis | **Warfarin** |
| Other infarcts and TIA | Aspirin **or** clopidogrel |
| Minor stroke or high-risk TIA | Both for 21 days, then one |

**Carotid artery on the side of the symptoms**

- **70 to 99%:** endarterectomy, best within 2 weeks
- **50 to 69%:** consider it
- **Under 50%:** drugs only

**Everyone:** high-dose statin with LDL under 70 mg/dL, HbA1c about 7%, no smoking. Blood pressure: your slides say under 140/90, or 130/80 with diabetes. Guidelines today say **under 130/80**.`, b: ['Look for [[atrial fibrillation::fig:af-ecg~Irregular beats (black arrows) and no P waves (blue arrows).]]. Found: **apixaban**, not aspirin.', 'Not from the heart: an antiplatelet and a statin.', 'Carotid **70 to 99%** with symptoms: surgery within two weeks.', 'Pressure under 130/80, LDL under 70.', 'Mechanical valve: **warfarin**.'], see: [['Atrial fibrillation', 'fig:af-ecg~Irregular beats (black arrows) and no P waves (blue arrows).'], ['Carotid syndrome', 'stroke.html#syndromes/ica'], ['Arteries at the base', 'fig:os-willis~Drawing of the arteries at the base of the brain.'], ['Cases to solve', 'stroke.html#cases']]},
   {h: 'What the exams ask', v: {f: 'mca-dense', cap: 'Plain CT. The thin bright line in front, on the right of the picture, is fresh clot in the left middle cerebral artery: a hyperacute infarct, not a bleed.'}, p: `| The story says | The answer is |
| Bright MCA on CT, symptoms for an hour | Hyperacute infarct in that MCA |
| New or old infarct? | Diffusion MRI |
| No blood, aphasia, gaze deviation | CT angiography |
| 3 hours, INR 1.3, platelets 142 | Thrombolysis **and** CT angiography |
| Global aphasia, right face and arm | Left MCA |
| Vomiting, ataxia, double vision, nystagmus | PICA |
| Left face, right limbs, eyes to the right | Left pons |
| Awake, only vertical eye movement | Both sides of the front pons |
| High pressure, drowsy, hemiplegia | Haemorrhage in the putamen |
| Balance needs | Eyes, inner ear, joints, muscles, cerebellum |

The commonest trap: you choose thrombolysis, but the story has no CT yet. **CT is the answer**.`, see: [['Eight real scans, test yourself', 'stroke.html#scans'], ['Patients to solve', 'stroke.html#cases'], ['Practice patient', 'osce.html#practice/p13']], b: ['No CT in the story yet: **CT is the answer**.', 'CT clean, aphasia or gaze deviation: **CT angiography**.', 'Leg [[ACA::scan:aca]], face and arm [[MCA::scan:lmca]], vision [[PCA::scan:pca]].', 'Haemorrhage: **130 to 140**. Before thrombolysis: **185/110**.']}],
  k: ['CT without contrast before any drug.', 'Leg: ACA. Face, arm, speech: MCA. Vision: PCA. Crossed signs: brainstem.', 'Thrombolysis to 4.5 hours, thrombectomy to 24 hours in selected patients.', 'Limits: 220/120, 185/110, 180/105, and systolic 130 to 140 for a bleed.', 'Atrial fibrillation: anticoagulant. Tight carotid with symptoms: surgery.'],
  x: [{q: 'A man has vertigo, a hoarse voice, a small right pupil and a clumsy right arm. He cannot feel pain on the right face and the left body. Power is normal. Where is the infarct?', o: ['Right lateral medulla', 'Right medial medulla', 'Left lateral medulla', 'Right midbrain'], a: 'Right lateral medulla', w: 'Crossed loss of pain with Horner syndrome and hoarseness, without weakness: PICA or vertebral artery.'}, {q: 'Two hours after the start, the CT shows no blood. The pressure is 205/115 on two readings. What do you do?', o: ['Lower it below 185/110, then thrombolyse', 'Thrombolyse now, lower the pressure later', 'Give up thrombolysis and start aspirin', 'Lower it below 120/80, then thrombolyse'], a: 'Lower it below 185/110, then thrombolyse', w: 'High pressure is a reason to treat the pressure, not to cancel the treatment.'}, {q: 'A woman has a small left hemisphere infarct. The left carotid artery is narrowed by 80%. She takes aspirin and a statin. What do you add?', o: ['Carotid endarterectomy', 'Apixaban for life', 'Yearly ultrasound', 'Carotid surgery on the right'], a: 'Carotid endarterectomy', w: 'Narrowing of 70 to 99% with symptoms on that side. Best within two weeks.'}],
  r: [['AHA/ASA guideline: acute ischaemic stroke. Stroke 2026', 'https://doi.org/10.1161/STR.0000000000000513'], ['AHA/ASA guideline: intracerebral haemorrhage. Stroke 2026, top messages', 'https://professional.heart.org/en/science-news/-/media/8F84B030E42A48F5A56370793520727F.ashx'], ['AHA/ASA guideline: prevention after stroke and TIA. Stroke 2021', 'https://doi.org/10.1161/STR.0000000000000375'], ['FDA. Update on the safety of Andexxa. 2025', 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa']]},
 {t: 'Epilepsy', m: 19, g: ['Say what makes one seizure epilepsy, and name any seizure by its start', 'Separate a seizure from a faint and from a functional seizure', 'Choose the first drug and treat status epilepticus by the clock'], full: [['Epilepsy and EEG, 15 lectures', 'course.html#epi'], ['19 real recordings', 'epi.html#eeg'], ['Blackout station', 'osce.html#history/fit']],
  s: [
   {h: 'Seizure, provoked seizure, epilepsy', v: {eeg: 'szl', t: 25, win: 20, cap: 'Real EEG of a left temporal seizure. In the left temporal rows a rhythm appears, grows and slows. The right side stays quiet.'}, p: `**Seizure:** brief signs because many neurons fire too much and **together**. Excitation (glutamate) wins over inhibition (GABA).

**Provoked seizure:** an acute cause, such as low sodium, low or high glucose, low calcium, alcohol withdrawal, or a stroke, head injury or brain infection in the last **7 days**. Treat the cause, usually without long-term drugs.

**Epilepsy** is a lasting tendency. One of three is enough:

1. **Two** unprovoked seizures **more than 24 hours** apart.
2. **One** unprovoked seizure, with a risk of at least **60%** over the next 10 years.
3. An epilepsy **syndrome**.

**Reflex** seizures, set off by light or reading, count too.

| After seizure number | Chance of another |
| 1 | 31 to 56% |
| 2 | 73% |
| 3 | 76% |

Higher after the first: a scar on MRI, discharges on EEG, an abnormal examination, a seizure from sleep.

Your slides: 5% of people have one seizure, 0.5 to 1% have epilepsy. Other sources say up to 10% have one.`, b: ['A seizure: too many neurons fire [[together::eeg:szl/25/20]].', '**Provoked:** sodium, glucose, alcohol withdrawal, brain injury within 7 days.', '**Epilepsy:** two unprovoked seizures, more than 24 hours apart.', 'Or one, with a risk of **60%** or more: [[discharges on EEG::eeg:alt]], a scar on MRI.', 'After two seizures the risk is about **73%**.'], see: [['A real seizure', 'eeg:szl/25/20'], ['One sharp wave between seizures', 'eeg:alt'], ['A normal EEG', 'eeg:closed'], ['History station', 'osce.html#history/fit/epi']], q: {q: 'A man had one unprovoked seizure. The MRI shows an old cortical infarct. Does he have epilepsy?', o: ['Yes, the risk is above 60%', 'No, one seizure is never enough', 'No, the stroke provoked it', 'Only after an abnormal EEG'], a: 'Yes, the risk is above 60%', w: 'An old scar is a lasting cause. A stroke provokes a seizure only within the first 7 days.'}},
   {h: 'Name the seizure: where does it start?', v: {eeg: 'g3', cap: 'Real EEG: spike and wave, about 3 per second, on both sides from the first moment.'}, p: `Ask for the **very first thing**. A warning (aura) means a **focal** start, even if a convulsion follows.

| Name (ILAE 2025) | You see | Old name |
| **Focal, preserved consciousness** | Aura, a twitching hand, fully awake | Simple partial |
| **Focal, impaired consciousness** | Stares, chews, picks at clothes, then confused | Complex partial |
| **Focal to bilateral tonic-clonic** | One place, then a convulsion | Secondarily generalised |
| **Absence** | Blank for seconds, no confusion after | Petit mal |
| **Myoclonic** | Quick jerk, awake | |
| **Atonic** | Sudden drop | Drop attack |
| **Tonic-clonic** | Stiff, then jerks, 1 to 2 minutes | Grand mal |

Consciousness has two parts: does the patient **answer**, and does he **remember**?

**Absence** comes many times a day, and deep breathing sets it off. The focal seizure lasts a minute or two and leaves confusion.`, b: ['Three steps: start, consciousness, then describe what you see.', '[[Focal::eeg:szl/25/20]]: one side first. An aura proves it.', 'Chews, stares, confused after: **focal, impaired consciousness**.', '[[Absence::fig:eeg-abs~Typical absence in an 8-year-old: 3 per second spike and wave in every row at once.]]: both sides at once, 3 per second, no confusion.', '[[Tonic-clonic::fig:eeg-gtc~A convulsion on EEG: fast activity (left), then muscle covers everything, then rhythmic jerks (right).]]: stiff, then jerks.'], see: [['Focal seizure', 'eeg:szl/25/20'], ['3 per second, scroll it', 'eeg:g3'], ['An absence in a child', 'fig:eeg-abs~Typical absence in an 8-year-old: 3 per second spike and wave in every row at once.'], ['Tonic-clonic seizure', 'fig:eeg-gtc~A convulsion on EEG: fast activity (left), then muscle covers everything, then rhythmic jerks (right).'], ['The 2025 names', 'fig:ilae~The basic version of the 2025 classification.']], q: {q: 'A woman feels tingling climb her right arm for 20 seconds. Then she loses consciousness, stiffens and jerks on both sides. What type is it?', o: ['Focal to bilateral tonic-clonic', 'Generalised onset tonic-clonic', 'Focal, preserved consciousness', 'Myoclonic'], a: 'Focal to bilateral tonic-clonic', w: 'The name follows the start. Tingling in the right arm begins in the left parietal lobe.'}},
   {h: 'Which lobe?', v: {ctx: ['Precentral', 'Postcentral', 'Pericalcarine', 'Transverse Temporal', 'Superior Temporal'], c: '#ffb13d', cap: 'Areas that give a clear first sign: movement, feeling, sound and sight. Drag to turn the brain.'}, p: `| First sign | Lobe |
| Rising stomach feeling, déjà vu, fear, then chewing and a stare | [[Temporal::anat.html#body/deep/dp:hippocampus_L]], mostly the hippocampus |
| Head and eyes forced to one side, wild movements, from sleep, under a minute | [[Frontal::anat.html#body/brain/cx:R:Caudal Middle Frontal]] |
| Jerks that march from hand to arm | [[Motor strip::anat.html#body/brain/cx:L:Precentral]] |
| Tingling that spreads | [[Parietal::anat.html#body/brain/cx:L:Postcentral]] |
| Flashes, coloured circles | [[Occipital::anat.html#body/brain/cx:L:Pericalcarine]] |

**Which side?** The **opposite** one. Left hand jerks: right brain. Head forced to the left: right frontal lobe. Arm weak for hours afterwards: **Todd paresis**, same rule.

**Seizure, aura or TIA?** Tingling that spreads in **seconds** is a seizure. Over 5 to 20 **minutes** it is migraine. All at once, and only loss: TIA or stroke.

! Short, identical attacks from sleep are often called "psychological". Think of the frontal lobe first. The scalp EEG can be normal.`, b: ['Ask for the **first** sign. It gives the place.', 'Stomach feeling, déjà vu, fear: [[temporal lobe::anat.html#body/deep/dp:hippocampus_L]].', 'Head forced round, wild, at night: [[frontal lobe::epi.html#semio/vers+hyper]].', 'Tingling that spreads: [[parietal lobe::anat.html#body/brain/cx:L:Postcentral]].', 'Flashes and colours: [[occipital lobe::eeg:occ]].', 'The brain side is **opposite** to the jerking hand.'], see: [['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L'], ['Temporal signs', 'epi.html#semio/epig+oral'], ['Frontal signs', 'epi.html#semio/vers+hyper'], ['Right temporal discharge', 'eeg:t4'], ['Left occipital discharge', 'eeg:occ'], ['Right temporal seizure', 'eeg:szr/38/20']], q: {q: 'A man has many attacks in sleep. His head is forced to the right, his legs kick wildly, and after 30 seconds he is awake. Where do they start?', o: ['Left frontal lobe', 'Right frontal lobe', 'Left temporal lobe', 'Right parietal lobe'], a: 'Left frontal lobe', w: 'Short, wild and from sleep: frontal. The head turns away from the focus.'}},
   {h: 'Seizure, faint or functional?', v: {f: 'af-ecg', cap: 'Do an ECG after every blackout. Here: atrial fibrillation. A dangerous rhythm can look like epilepsy.'}, p: `| Ask | Faint (syncope) | Tonic-clonic seizure |
| Before | Standing, heat, a new blood pressure drug, dizzy | Nothing, or an aura |
| Colour | **Pale** | Blue |
| Length | Under 30 seconds | 1 to 2 minutes |
| Movement | A few uneven jerks are common | Stiff, then rhythmic |
| Tongue | Rarely bitten | Bitten **at the side** |
| After | Clear within seconds | **Confused 2 to 30 minutes** |

**Incontinence** helps little: your slides list it as common in both. One exam key takes it for a seizure, because the other options there fit a faint. Head and eyes **forced** to one side: seizure.

**Functional seizure:** eyes closed, head from side to side, stops and starts, over 2 minutes, then talks at once. It can start in the waiting room. Proof: **video EEG** is normal during the attack. Treatment: explain it kindly, then **psychotherapy**. The attacks are not on purpose. Some of these patients also have epilepsy.

! Collapse during exercise or lying down, palpitations, or sudden death in the family: this is the **heart** until excluded.`, b: ['Every blackout gets an **ECG**. Then the witness tells the story.', '**Pale, seconds, clear at once:** faint. A few jerks are normal.', '**Blue, minutes, confused after, side of the tongue:** seizure.', '**Eyes closed, long, talks at once:** functional. [[Alpha waves::eeg:closed]] during the attack.'], see: [['ECG after a blackout', 'fig:af-ecg~Do an ECG after every blackout. Here: atrial fibrillation.'], ['Faint: history', 'osce.html#history/fit/faint'], ['Functional seizure: history', 'osce.html#history/fit/func'], ['Heart rhythm: history', 'osce.html#history/fit/card'], ['Alpha: an awake brain', 'eeg:closed']], q: {q: 'A student stands in a hot hall, turns pale and falls. Her arms jerk for five seconds. After 20 seconds she knows where she is. What was it?', o: ['Vasovagal syncope', 'Tonic-clonic seizure', 'Absence seizure', 'Functional seizure'], a: 'Vasovagal syncope', w: 'Trigger, pallor, a short time and a clear head. Brief jerks do not make it epilepsy.'}},
   {h: 'After the first seizure: tests and causes', v: {f: 'hs', cap: 'Coronal T2 MRI: the right hippocampus (circle, left of the picture) is small and bright. This is hippocampal sclerosis.'}, p: `**Everyone:** a witness, glucose, sodium, calcium, magnesium, kidney, liver, blood count, **ECG**. Known epilepsy: ask about missed tablets and measure the level.

**Scan.** Your slides say: CT for all, MRI for selected patients. Guidelines today say: **MRI with an epilepsy protocol** for nearly every adult, and CT only in the emergency. A stable patient in the exam: MRI.

**EEG** names the type. In people with epilepsy half of the first ones are [[normal::eeg:closed]]. Sleep finds more.

| Cause | Clue |
| [[Hippocampal sclerosis::fig:hs~The right hippocampus (circle) is small and bright.]] | Temporal seizures, drugs fail |
| [[Cortical dysplasia::fig:fcd~A malformation of the right frontal cortex (arrows), found with an epilepsy MRI protocol.]] | Young, routine MRI normal |
| Old stroke, tumour | First seizure after 60 |
| Infection | Fever, headache |
| **Autoimmune** | Weeks of changed behaviour, face and arm jerks, other immune disease: GAD65, LGI1, NMDA antibodies |

! Fever, stiff neck **and** a seizure: antibiotics now, then **CT before the lumbar puncture**.`, b: ['Glucose, sodium, calcium, **ECG** for everyone.', 'MRI finds the cause: [[hippocampal sclerosis::fig:hs~The right hippocampus (circle) is small and bright.]] or [[dysplasia::fig:fcd~A malformation of the right frontal cortex (arrows), found with an epilepsy MRI protocol.]].', 'A [[normal EEG::eeg:closed]] does not exclude epilepsy.', 'Changed behaviour, [[face and arm jerks::fig:dm-lgi1~FLAIR: the right medial temporal lobe is bright and swollen (arrows). LGI1 antibodies were positive.]], diabetes type 1: **antibodies**.', 'Fever and a seizure: antibiotics, **CT**, then lumbar puncture.'], see: [['Hippocampal sclerosis', 'fig:hs~The right hippocampus (circle) is small and bright.'], ['Cortical dysplasia', 'fig:fcd~A malformation of the right frontal cortex (arrows), found with an epilepsy MRI protocol.'], ['Immune encephalitis', 'fig:dm-lgi1~FLAIR: the right medial temporal lobe is bright and swollen (arrows). LGI1 antibodies were positive.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L']]},
   {h: 'Syndromes and drugs', v: {f: 'eeg-psw', cap: 'Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.'}, p: `| Syndrome | Story and EEG | First drug |
| **Juvenile myoclonic** | Teenager, morning jerks, convulsion after little sleep. Polyspikes, 4 to 6 per second | Valproate in men, levetiracetam in women |
| **Childhood absence** | Blank many times a day. 3 per second | Ethosuximide |
| **Centrotemporal (rolandic)** | Child, face twitches at night | Often none |
| **Mesial temporal** | Stomach feeling, stares | As for focal, often surgery |

**Focal epilepsy.** Exam key: **carbamazepine**. Guidelines today: **lamotrigine or levetiracetam** first, carbamazepine next.

! **Carbamazepine and phenytoin can make jerks and absences worse.** Not in juvenile myoclonic epilepsy.

**Valproate** harms the unborn child: avoid it if pregnancy is possible. UK rules now restrict it in men under 55 too.

**Start** after two seizures, or after one with a high risk. **One drug**, low and slow. Never stop suddenly.

**70%** become well controlled, **30%** do not. After **two** suitable drugs have failed, refer for surgery.

**Tell every patient:** no driving until cleared, showers and not baths, enough sleep. Sudden unexpected death (**SUDEP**) is rare. Good control protects best.`, b: ['Morning jerks, teenager: **juvenile myoclonic epilepsy**, [[polyspikes::fig:eeg-psw~Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.]] on EEG.', 'Valproate in men, **levetiracetam** in women. **No carbamazepine.**', '[[Absence::fig:eeg-abs~Typical absence in an 8-year-old: 3 per second spike and wave in every row at once.]]: ethosuximide.', 'Focal: carbamazepine in the key, **lamotrigine or levetiracetam** today.', 'Two drugs failed: refer. [[Hippocampal sclerosis::fig:hs~The right hippocampus (circle) is small and bright.]] can be operated.'], see: [['Polyspikes in JME', 'fig:eeg-psw~Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.'], ['3 per second', 'eeg:g3'], ['Flashing light sets it off', 'fig:eeg-ppr~Flashing light at 12 per second sets off generalised discharges (red bracket).'], ['Compare the syndromes', 'epi.html#syn'], ['The way to surgery', 'fig:surg~The path to epilepsy surgery in one centre: tests outside the skull, then inside it, then the operation.']], q: {q: 'A woman of 20 drops her cup in the morning and had a convulsion after a night without sleep. Which drug fits best?', o: ['Levetiracetam', 'Carbamazepine', 'Valproate', 'Phenytoin'], a: 'Levetiracetam', w: 'Juvenile myoclonic epilepsy. Carbamazepine and phenytoin can worsen it, and valproate harms a pregnancy.'}},
   {h: 'Status epilepticus: treat by the clock', v: {f: 'eeg-gtc', cap: 'A convulsion on EEG: fast activity (left), then muscle covers everything, then rhythmic jerks (right). After five minutes it is unlikely to stop alone.'}, p: `**Status:** a seizure of **more than 5 minutes**, or two without waking up in between.

| Minutes | Do |
| 0 to 5 | Airway, oxygen, IV line, **glucose**. Thiamine if alcohol or poor food |
| 5 to 20 | **Benzodiazepine in full dose:** lorazepam IV 4 mg, may repeat once. No line: midazolam IM 10 mg |
| 20 to 40 | **One second drug IV:** fosphenytoin, levetiracetam or valproate |
| Over 40 | ICU, tube, **midazolam or propofol** infusion, EEG |

Doses are for adults. Your slides give phenytoin, fosphenytoin and phenobarbital as second drugs. A large trial found levetiracetam, fosphenytoin and valproate **equal**.

**Cause:** in known epilepsy most often **missed or changed tablets**. Others: stroke, lack of oxygen, low sodium, alcohol, infection.

**Refractory:** two suitable drugs have failed.

! Still not awake **20 to 30 minutes** after the jerks stop, or the eyes flicker: suspect **non-convulsive status**. Order an [[EEG::eeg:szr/38/20]].

**Who dies?** About 22%, your slides say. The worst cause is **lack of oxygen after cardiac arrest**. Old age and more than one hour also count.`, b: ['**Five minutes** is status. Start the clock.', 'Airway, oxygen, **glucose**.', 'Then **lorazepam** 4 mg IV, or midazolam 10 mg IM. Full dose.', 'Then one of: **fosphenytoin, levetiracetam, valproate**.', 'Does not wake up: [[EEG::eeg:szr/38/20]]. The seizure may go on without jerks.'], see: [['A convulsion on EEG', 'fig:eeg-gtc~A convulsion on EEG: fast activity (left), then muscle covers everything, then rhythmic jerks (right).'], ['How a seizure looks on EEG', 'eeg:szr/38/20'], ['After a stroke: discharges', 'fig:eeg-lpd~EEG after an acute right MCA stroke: sharp waves that return again and again on the right (red marks).'], ['Coma station', 'osce.html#exam/coma']], q: {q: 'A woman still convulses after two full doses of lorazepam. 25 minutes have passed, glucose is normal. What next?', o: ['Fosphenytoin IV', 'Lorazepam, third dose', 'Levetiracetam tablets', 'Propofol infusion'], a: 'Fosphenytoin IV', w: 'Move to the second step. IV levetiracetam or valproate is as good. Propofol comes after that.'}},
   {h: 'What the exams ask', v: {f: 'eeg-psw', cap: 'Polyspike and wave in a 14-year-old with juvenile myoclonic epilepsy. Exams like this story.'}, p: `| The story says | The answer is |
| Two unprovoked seizures, over 24 hours apart | Epilepsy |
| Risk after the second seizure | About 73% |
| Stomach feeling, déjà vu, fear | Temporal lobe |
| Forced head turn, violent, at night | Frontal lobe |
| Chewing, staring, then confused | Focal, impaired consciousness |
| Morning jerks, polyspikes | Juvenile myoclonic epilepsy |
| Drug that makes it worse | Carbamazepine |
| First drug for focal seizures | Carbamazepine in the key |
| Pale, standing, clear at once | Syncope |
| 12 minutes, normal EEG, talks at once | Functional: psychotherapy |
| Known epilepsy, now in status | Missed tablets |
| Highest death rate in status | Lack of oxygen |
| Type 1 diabetes, changed behaviour, twitching face and hand | Autoimmune epilepsy |

The commonest trap: a faint with a few jerks called epilepsy. Ask how long the **confusion** lasted.`, see: [['Test yourself on real EEGs', 'epi.html#eeg'], ['Signs to lobe: cases', 'epi.html#semio'], ['Practice patient', 'osce.html#practice/p2']], b: ['Morning jerks and [[polyspikes::fig:eeg-psw~Polyspike and wave, faster than 3 per second, in a 14-year-old with juvenile myoclonic epilepsy.]]: no carbamazepine.', 'Pale and clear at once: **syncope**. Blue and confused: **seizure**.', 'Déjà vu: temporal. Head turn at night: frontal. Tingling: parietal.', 'Over five minutes: **lorazepam**.']}],
  k: ['Two unprovoked seizures, or one with a risk of 60%: epilepsy.', 'The first sign gives the place. An aura means a focal start.', 'Confusion after it: seizure. Clear at once: faint.', 'Juvenile myoclonic epilepsy: never carbamazepine. Possible pregnancy: no valproate.', 'Five minutes: benzodiazepine in full dose. Does not wake up: EEG.'],
  x: [{q: 'A man of 30 jerks with his left hand for a minute. He is awake and can talk. Where is the discharge on the EEG?', o: ['Right central region', 'Left central region', 'Right occipital region', 'Both sides at once'], a: 'Right central region', w: 'The motor strip drives the opposite hand. He is awake: focal with preserved consciousness.'}, {q: 'A woman of 50 convulsed for 20 minutes. Treatment stopped the jerks 40 minutes ago. She does not wake up and her eyelids flicker. Glucose and CT are normal. Which test?', o: ['EEG', 'Lumbar puncture', 'MRI of the neck', 'Prolactin'], a: 'EEG', w: 'The seizure may go on in the brain without jerks. Only the EEG shows it.'}, {q: 'A boy of 17 is clumsy at breakfast and had his first convulsion after an exam night. His doctor gave carbamazepine, and the jerks got worse. Why?', o: ['It can worsen myoclonic seizures', 'The dose was too low for him', 'He has a functional disorder', 'It lowers the blood glucose'], a: 'It can worsen myoclonic seizures', w: 'Drugs that block sodium channels, such as carbamazepine and phenytoin, can worsen jerks and absences.'}],
  r: [['Beniczky et al. Updated classification of epileptic seizures. Epilepsia 2025', 'https://doi.org/10.1111/epi.18338'], ['Fisher et al. A practical clinical definition of epilepsy. Epilepsia 2014', 'https://doi.org/10.1111/epi.12550'], ['American Epilepsy Society: treatment of convulsive status epilepticus. 2016', 'https://doi.org/10.5698/1535-7597-16.1.48'], ['NICE NG217: epilepsies', 'https://www.nice.org.uk/guidance/ng217']]},
 {t: 'Multiple sclerosis', m: 18, g: ['Recognise an attack and separate it from a pseudo-relapse', 'Find the typical lesions on a real MRI and make the diagnosis', 'Treat the attack, prevent the next one, and know the diseases that imitate MS'], full: [['MS course, 7 lectures', 'course.html#ms'], ['Real MS brains to read', 'ms.html#mri'], ['History of an attack', 'osce.html#history/numb/ms']],
  s: [
   {h: 'What MS is', v: {f: 'ms-histo', cap: 'Real brain tissue. In a, myelin is stained brown: the pale area with a sharp edge has lost it. That is a plaque. In b, the same area is stained for immune cells, which crowd at the edge.'}, p: `In multiple sclerosis (MS) the immune system attacks **myelin of the central nervous system**: brain, spinal cord and optic nerve. Each patch of lost myelin is a **plaque**. T cells and B cells start it, macrophages strip the myelin, and in time the axon dies too.

Plaques are **spread in space and in time**: several places, several dates. This one sentence is also the diagnosis.

| Who and why | Detail |
| Age | Mostly 20 to 40 |
| Sex | Women, 2 to 3 times more often |
| Infection | Epstein-Barr virus, in nearly everyone with MS |
| Environment | **Low vitamin D**, little sun, smoking, obesity when young |
| Genes | HLA-DR2 (DRB1*15:01). A brother or sister has a 2 to 4% risk |
| Saudi Arabia | About 40 in 100,000, and rising |

No single cause is known. MS is not contagious.`, b: ['Immune attack on **central myelin**: brain, cord, optic nerve.', 'Each patch is a plaque. Here is one [[in a living brain::mri:case2/pv/1]].', 'Woman, 20 to 40, **low vitamin D**, smoking, Epstein-Barr virus.', 'Remember: **spread in space and in time**.'], see: [['Plaque in the tissue', 'fig:ms-histo~Myelin is brown. The pale area has lost it.'], ['Plaque on a real MRI', 'mri:case2/pv/1'], ['The cell that is attacked', 'fig:os-glia~The oligodendrocyte makes the myelin of the brain and cord.']], q: {q: 'A man with new MS works night shifts indoors. Which factor in his life is linked to MS?', o: ['Low vitamin D', 'Low vitamin B12', 'Low folic acid', 'Low vitamin B1'], a: 'Low vitamin D', w: 'Little sun and low vitamin D raise the risk. B12 deficiency damages the cord, but it is another disease.'}},
   {h: 'How an attack looks', v: {f: 'ino', cap: 'First attack of MS: internuclear ophthalmoplegia on both sides. The nine photographs show nine directions of gaze. On looking to the side, the eye that should turn in does not turn in fully.'}, p: `An **attack** (relapse) is a new or worse neurological symptom that lasts **24 hours or more**, without fever or infection. It builds over days and fades over weeks.

| Where | What the patient has |
| Sensory tracts | Tingling, numbness. **The commonest first symptom** |
| [[Optic nerve::fig:ms-on~Right optic nerve bright and swollen (b, c). In a: a lesion that touches the cortex.]] | Pain on moving one eye, colours fade, afferent pupil defect |
| [[Cord::msfig:0]] | Numb from the waist down, urgency, stiff legs |
| [[MLF in the brainstem::anat.html#paths/mlf]] | Double vision: internuclear ophthalmoplegia (INO) |
| Cerebellum | Unsteady, shaky hand, slurred speech |

**Lhermitte sign:** bending the neck sends an electric shock down the back. The plaque is in the [[dorsal columns of the neck::anat.html#cord/C4/gr+cu~cu]].

**Uhthoff phenomenon:** old symptoms come back for a while with heat or exercise.

Ask also about fatigue, bladder, sex, mood and memory.

! **Pseudo-relapse:** old symptoms return with fever or a urine infection. Treat the infection, not the MS. Check the urine before you give steroids.`, b: ['New symptom, **over 24 hours**, no fever. It builds over days.', 'Commonest start: **tingling or numbness**.', 'One painful eye, colours washed out: [[optic neuritis::fig:ms-on~Right optic nerve bright and swollen (b, c). In a: a lesion that touches the cortex.]].', 'Electric shock on bending the neck: **Lhermitte**, [[dorsal columns::anat.html#cord/C4/gr+cu~cu]].', 'Old signs plus fever: **pseudo-relapse**. Treat the infection.'], see: [['Optic neuritis on MRI', 'fig:ms-on~Right optic nerve bright and swollen (b, c). In a: a lesion that touches the cortex.'], ['The cut behind an INO', 'anat.html#paths/mlf'], ['INO at the bedside', 'osce.html#signs/ino'], ['Dorsal columns of the neck', 'anat.html#cord/C4/gr+cu~cu'], ['Afferent pupil defect', 'osce.html#signs/rapd']], q: {q: 'A woman with MS has her old right leg weakness again since yesterday. She has a temperature of 38.7 and burning urine. What is the next step?', o: ['Treat the urine infection', 'IV methylprednisolone', 'Plasma exchange', 'Change her MS drug'], a: 'Treat the urine infection', w: 'Old signs with fever are a pseudo-relapse. Steroids would only add risk.'}},
   {h: 'The course over years', v: {f: 'ms-new', cap: 'Old scan, new scan, and the difference between them. Red circles: one new lesion in the cerebellum. The patient felt nothing.'}, p: `| Name | The line on the graph |
| RIS (found by chance) | Typical scan, no symptoms |
| CIS (first attack) | One attack so far |
| **Relapsing-remitting** | Attacks with recovery. About 85% at the start |
| **Secondary progressive** | First attacks, then steady decline |
| **Primary progressive** | Steady decline **from day one**, no attacks. About 10 to 15% |

Most new lesions are **silent**. So the scan is repeated, also when the patient is well.

After a first optic neuritis, **lesions on the brain MRI** are the strongest sign that MS will follow.`, d: '**Rare variants.** Balo concentric sclerosis: rings of lost and kept myelin, like a cut onion. Marburg: very fast, large lesions, often fatal without strong treatment. Schilder: large lesions on both sides, mostly in children. A single big plaque can look like a tumour. On biopsy, large astrocytes with broken nuclei (**Creutzfeldt cells**) then point to active demyelination. They have nothing to do with Creutzfeldt-Jakob disease.', b: ['85% start with **attacks and recovery**. Most new lesions stay silent.', 'Same brain, two dates: [[the old and the new scan::cmp:pair4/0]].', 'Attacks first, then slow decline: **secondary progressive**.', 'Worse from day one, no attacks: **primary progressive**.'], see: [['Flick: old scan, new scan', 'cmp:pair4/0'], ['A big plaque like a tumour', 'fig:in-ring-msor~Demyelination with an open ring after contrast.'], ['Hunt for new lesions yourself', 'ms.html#compare']], q: {q: 'A man of 47 has had stiff, weak legs for four years. It became worse from the first month, without attacks. Bands in the CSF. Which course?', o: ['Primary progressive', 'Secondary progressive', 'Relapsing-remitting', 'Clinically isolated'], a: 'Primary progressive', w: 'Secondary progressive needs attacks first. He never had one.'}},
   {h: 'Read the MRI', v: {f: 'ms-dawson', cap: 'FLAIR MRI, axial. Yellow arrows: oval lesions beside the ventricles, pointing away from them. These are Dawson fingers.'}, p: `Ask for brain **and whole spine**, with gadolinium. On FLAIR, CSF is black and plaques are white. Look at the places in this order:

1. [[Periventricular::mri:case2/pv/1]]: touches the ventricle, oval, at a right angle to it. From the side it looks like [[fingers on the corpus callosum::mri:case2/pv/1/2]].
2. [[Cortical or juxtacortical::mri:case2/jc/0]]: touches the cortex.
3. [[Infratentorial::mri:case2/it/0]]: brainstem, cerebellum.
4. [[Spinal cord::msfig:0]]: short, at the edge of the cord.
5. [[Optic nerve::msfig:2]].

Spots in the [[deep white matter::mri:case2/dw/0]] that touch nothing do not count. Age, high blood pressure and migraine make them too.

| Sequence | Use |
| T1 with gadolinium | **New** lesions light up for 2 to 8 weeks |
| T1, dark spots ([[black holes::mri:case2/it/0/0/t1]]) | Old, axons lost |

Two newer signs help when you doubt: a [[vein in the centre::fig:ms-cvs~Blue circle: a dark line, the vein, runs through the lesion.]] of the lesion, and a dark iron rim.`, b: ['**Oval, touching the ventricle**, pointing away: Dawson fingers.', 'The same on a scan you can move: [[beside the ventricle::mri:case2/pv/1]].', 'Touching the cortex: [[juxtacortical::mri:case2/jc/0]].', 'Below the tentorium: [[brainstem and cerebellum::mri:case2/it/0]].', 'Touches nothing: [[deep white matter::mri:case2/dw/0]]. **Does not count.**'], see: [['Beside the ventricle', 'mri:case2/pv/1'], ['The same, from the side', 'mri:case2/pv/1/2'], ['Touching the cortex', 'mri:case2/jc/0'], ['Brainstem and cerebellum', 'mri:case2/it/0'], ['Deep: does not count', 'mri:case2/dw/0'], ['Cord lesion', 'msfig:0']]},
   {h: 'Make the diagnosis', v: {f: 'ms-dis', cap: 'Top: lesions in four typical places (arrowheads). Bottom: spread in time, and bands in the CSF (g) that are not in the blood. The fifth place, the optic nerve, is not shown.'}, p: `Start with a **typical story** and no better explanation. Then count (McDonald criteria **2024**):

| Places, out of 5 | You also need |
| 4 or 5 | Nothing more |
| 2 or 3 | **One** of: spread in time, positive CSF, central vein sign |
| 1 | Spread in time or positive CSF, **and** central vein sign or iron rim |

**Spread in time:** a second attack, a [[new lesion::cmp:pair4/0]], or one scan with enhancing and old lesions together.

**CSF:** **oligoclonal IgG bands** in the CSF and not in the serum, in about 85 to 90%. Cells are few.

**Evoked potentials** ([[VEP::fig:ms-vep~The P100 wave comes later in B and D, the right eye, than in A and C.]]) find **silent** lesions. Your slides say that they are not specific. That is true. But since 2024 a clear delay can prove the optic nerve as one of the five places.

Older books (2017) count four places, without the optic nerve, and always ask for spread in time or bands.

Also exclude: B12, TSH, HIV, syphilis, ANA.`, b: ['Typical story first. Then count **places**.', '2 or 3 places: add time, bands **or** central veins.', 'CSF: **oligoclonal bands**, not in the blood.', 'Silent optic nerve lesion: [[VEP is late::fig:ms-vep~The P100 wave comes later in B and D, the right eye, than in A and C.]].', 'New in 2024: the **optic nerve** is the fifth place.'], see: [['Late VEP', 'fig:ms-vep~The P100 wave comes later in B and D, the right eye, than in A and C.'], ['Central vein sign', 'fig:ms-cvs~Blue circle: a dark line, the vein, runs through the lesion.'], ['Flowchart 2024', 'fig:ms-flow~The 2024 criteria step by step. CVS: central vein sign. PRL: iron rim. OCB: bands.'], ['Try the criteria on patients', 'ms.html#criteria']], q: {q: 'A woman had one attack of myelitis. Her eyes are normal. Why does she get a visual evoked potential?', o: ['To find a silent optic nerve lesion', 'To measure her visual field', 'To look for epilepsy', 'To see early disc swelling'], a: 'To find a silent optic nerve lesion', w: 'A late P100 shows slow conduction, even when she sees well.'}},
   {h: 'Diseases that imitate MS', v: {img: 'img/ms_cord_inflam.jpg', dark: 1, cap: 'Cord lesions side by side. A: MS, short. B: NMOSD, long and central. C: MOGAD, long and thin. D: sarcoidosis. E: paraneoplastic.', src: 'Cacciaguerra et al., Front Neurol 2022, CC BY 4.0'}, p: `| | MS | NMOSD | ADEM |
| Patient | Young adult | Adult, mostly women | **Child** after an infection |
| Attack | One eye, partial cord | **Both eyes**, paraplegia, hiccups | **Drowsy, seizures** |
| MRI | Small, scattered plaques | [[Cord 3 segments or more::msfig:0]], chiasm | Large, both sides |
| CSF | Bands | More cells, can be over 100, bands rare | Cells, bands rare |
| Test | Criteria | **Aquaporin-4 antibody** | Clinical, MOG antibody |

NMOSD is neuromyelitis optica. **MOGAD** is the third relative: swollen discs, and lesions that [[later disappear::msfig:4]].

In our region ask about mouth and genital ulcers: **Behçet disease**.

! Interferon beta, fingolimod and natalizumab can make NMOSD **worse**. Test for the antibody before you start.`, b: ['MS in the cord is **short** (A). NMOSD is **long** (B).', 'Both eyes and both legs: test **aquaporin-4**.', 'Child, recent virus, drowsy, seizure: **ADEM**.', 'Lesions that [[vanish later::msfig:4]]: MOGAD.'], see: [['Cord lesions compared', 'msfig:0'], ['Optic nerves compared', 'msfig:2'], ['Brain lesions months later', 'msfig:4'], ['MS or a mimic? Quiz', 'ms.html#mimics']], q: {q: 'A woman loses vision in both eyes. Three weeks later both legs are paralysed, with a long cord lesion. The brain MRI is normal. Which test?', o: ['Aquaporin-4 antibody', 'Oligoclonal bands', 'Vitamin B12', 'Nerve conduction'], a: 'Aquaporin-4 antibody', w: 'Optic nerves and a long cord lesion with a normal brain: NMOSD.'}},
   {h: 'Treatment: now, and for the next years', v: {f: 'ms-dmt', cap: 'Drawing: four ways to stop the lymphocytes. Change them, kill them, slow their growth, or keep them out of the brain (natalizumab, fingolimod).'}, p: `**The attack.** First exclude infection. Then **methylprednisolone 1 g IV daily for 3 to 5 days**. It makes recovery **faster**. It does not change the final result and does not prevent the next attack.

No recovery after steroids in a severe attack: **plasma exchange**. Your slides also list immunoglobulin (IVIG). The evidence for it is weak, so it comes after plasma exchange.

**The next years.** A disease-modifying drug, started early:

| Group | Drugs | Watch |
| Injection | Interferon beta, glatiramer | Mild effect, may go on in pregnancy if needed |
| Tablet | Fingolimod, siponimod | Slow pulse, macular oedema, **not in pregnancy** |
| Tablet | Teriflunomide, cladribine | **Not in pregnancy** |
| Infusion | **Ocrelizumab**, rituximab | Hepatitis B, infections |
| Infusion | Natalizumab | [[PML::fig:in-pml~PML: white matter of the left frontal lobe, without swelling.]] from JC virus |
| Infusion | Alemtuzumab | Thyroid, platelets |

Primary progressive: **ocrelizumab**.

Symptoms need care too: baclofen for spasticity, bladder, mood, sleep, and **exercise**.`, b: ['These drugs prevent the **next** attack.', 'The attack **now**: methylprednisolone 1 g IV, 3 to 5 days.', 'Severe and no better: **plasma exchange**.', 'Natalizumab: fear [[PML::fig:in-pml~PML: white matter of the left frontal lobe, without swelling.]]. Ocrelizumab: check hepatitis B.', 'Planning a baby: no teriflunomide, cladribine or fingolimod.'], see: [['How the drugs work', 'fig:ms-dmt~Drawing: change, kill, slow, or keep out the lymphocytes.'], ['PML on MRI', 'fig:in-pml~PML: white matter of the left frontal lobe, without swelling.'], ['Drugs in depth', 'course.html#ms/7']], q: {q: 'A man with MS cannot stand after five days of IV methylprednisolone. There is no infection. What next?', o: ['Plasma exchange', 'Interferon beta', 'Glatiramer', 'Baclofen'], a: 'Plasma exchange', w: 'Interferon and glatiramer prevent later attacks. They do not treat this one.'}},
   {h: 'What the exams ask', v: {f: 'ms-dawson', cap: 'If you remember one picture: oval lesions beside the ventricles.'}, p: `| The story says | The answer is |
| Electric shock on bending the neck | Lhermitte sign |
| Commonest first presentation | Sensory symptoms |
| Two attacks in two places | MRI of brain and spine with gadolinium |
| Worse from the start, no attacks | Primary progressive |
| Relapse for 3 days, no fever | IV methylprednisolone |
| Old signs, fever, burning urine | Treat the infection |
| Steroids failed | Plasma exchange |
| CSF in MS | Oligoclonal IgG bands |
| Incontinence, blurred vision, high IgG in CSF | MS |
| Both eyes, long cord lesion, over 100 cells | Neuromyelitis optica |
| Child after a virus, drowsy | ADEM |
| Environment | Low vitamin D |

Commonest trap: ocrelizumab or interferon as the answer for an attack **today**. They prevent. Steroids treat.`, see: [['Plaques on a real MRI', 'mri:case2/pv/1'], ['MS or a mimic? Quiz', 'ms.html#mimics'], ['History of an attack', 'osce.html#history/numb/ms']], b: ['Shock on bending the neck: **Lhermitte**. First symptom: **sensory**.', 'Relapse now: **methylprednisolone**. Failed: **plasma exchange**.', 'Fever and old signs: **treat the infection**.', 'CSF: **oligoclonal bands**. Both eyes and long cord lesion: **NMO**.']}],
  k: ['MS is spread in space and in time, with no better explanation.', 'An attack lasts over 24 hours, without fever. Check the urine first.', 'Count the places: ventricle, cortex, brainstem, cord, optic nerve.', 'Steroids speed recovery. Disease-modifying drugs prevent the next attack.', 'Both eyes or a long cord lesion: test aquaporin-4.'],
  x: [{q: 'A woman of 26 is numb from the waist down for six days. Two years ago she had painful loss of vision in one eye, which recovered. Which test now?', o: ['MRI of brain and spine with gadolinium', 'Nerve conduction studies of both legs', 'CT of the brain with contrast', 'Visual evoked potentials'], a: 'MRI of brain and spine with gadolinium', w: 'Two attacks in two places of the central nervous system. MRI shows the plaques and excludes compression.'}, {q: 'After a second relapse in one year and two new lesions, a woman takes no drug. What lowers the risk of the next relapse?', o: ['Ocrelizumab', 'Methylprednisolone', 'Plasma exchange', 'Baclofen'], a: 'Ocrelizumab', w: 'Methylprednisolone and plasma exchange treat an attack. Baclofen treats stiffness.'}, {q: 'A 7-year-old is drowsy, has a seizure and is weak in all limbs, ten days after a virus. MRI: large lesions on both sides. What is it?', o: ['ADEM', 'Relapsing MS', 'Neuromyelitis optica', 'Primary progressive MS'], a: 'ADEM', w: 'A single illness after an infection, with drowsiness and large lesions on both sides.'}],
  r: [['Montalban et al. 2024 revisions of the McDonald criteria. Lancet Neurol 2025', 'https://doi.org/10.1016/S1474-4422(25)00270-4'], ['ECTRIMS and EAN guideline on the treatment of MS', 'https://doi.org/10.1177/1352458517751049'], ['Plasma exchange in MS relapses that resist steroids. Biomedicines 2025', 'https://mdpi.com/2227-9059/13/10/2399'], ['Balo concentric sclerosis, eight cases. BMC Neurol 2020', 'https://doi.org/10.1186/s12883-020-01971-2']]},
 {t: 'CNS infection', m: 20, g: ['Separate meningitis, encephalitis and abscess at the bedside', 'Put the first hour in the right order and choose the drugs', 'Recognise herpes encephalitis, TB, and infections in HIV'], full: [['Infections course, 7 lectures', 'course.html#infect'], ['CSF trainer', 'lab.html#infect/csf/b1'], ['Fever with confusion: history', 'osce.html#history/fev']],
  s: [
   {h: 'Which part is infected?', v: {f: 'in-neck', cap: 'A photograph from about 1912: neck stiffness in epidemic meningitis. The head is bent back and the skin of the neck is folded.'}, p: `| | Meningitis | Encephalitis | Abscess |
| Where | Meninges and CSF | Brain tissue | A ball of pus in the brain |
| The patient | Head and neck hurt | **Is a different person** | Has a **focal sign** |
| Clue | Stiff neck | Odd behaviour, seizures | Ear, sinus, tooth or heart |

**Bacterial meningitis, four signs:** headache, stiff neck, fever, changed consciousness. Almost all patients have at least **two**. Under half have the classic three: fever, stiff neck, changed consciousness.

- **Neck stiffness:** resistance when you bend the head forward.
- **Brudzinski:** bend the **neck**, and the hips and knees bend by themselves.
- **Kernig:** hip at 90 degrees, straighten the **knee**: it hurts and is resisted.

These signs help when present. When absent, they exclude nothing.

Then undress the patient. Look for a [[rash that does not fade::fig:in-rash~Meningococcal purpura on both legs.]] under a glass. Look at the [[discs::fig:ha-papil~Papilloedema in both eyes.]], ears, teeth and sinuses.`, b: ['**Stiff neck:** the meninges are inflamed.', 'Confused, strange, seizure: **the brain itself**, encephalitis.', 'Headache and a focal sign: think of [[an abscess::fig:in-abscess~One patient: bright pus on diffusion (b), a ring after contrast (c), a second abscess (d).]].', 'Neck bends the hips: **Brudzinski**. Knee hurts: **Kernig**.', 'Undress the patient: [[this rash::fig:in-rash~Meningococcal purpura on both legs.]] is meningococcus.'], see: [['Rash of meningococcus', 'fig:in-rash~Meningococcal purpura on both legs.'], ['Brain abscess on MRI', 'fig:in-abscess~One patient: bright pus on diffusion (b), a ring after contrast (c), a second abscess (d).'], ['Kernig and Brudzinski', 'osce.html#signs/kernig'], ['Testing the neck', 'osce.html#signs/stiff'], ['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.']], q: {q: 'You bend the neck of a feverish man, and his hips and knees bend by themselves. Which sign is this?', o: ['Brudzinski sign', 'Kernig sign', 'Lhermitte sign', 'Babinski sign'], a: 'Brudzinski sign', w: 'Kernig starts at the knee. Lhermitte is an electric shock down the back.'}},
   {h: 'Which germ? Age and risk tell you', v: {f: 'in-gram-mening', cap: 'Gram stain of meningococcus: pink (Gram-negative) cocci, in pairs.'}, p: `| Patient | Think first of |
| Newborn | Group B streptococcus, **E. coli**, Listeria |
| Child, student, barracks, Hajj | **Meningococcus** |
| Adult | **Pneumococcus** |
| Over 50, pregnant, weak immunity | Pneumococcus and **Listeria** |
| No spleen, sickle cell, ear infection, skull fracture, second meningitis | Pneumococcus |
| Head wound, operation | Staphylococci, Gram-negative rods |
| Shunt | **Coagulase-negative staphylococci** |
| HIV, CD4 very low | Cryptococcus |

The **Gram stain** finds the germ in about 70 to 80%:

- Pink pairs: meningococcus
- [[Purple pairs::fig:in-gram-pneumo~Gram stain of pneumococcus: purple cocci in pairs and short chains.]]: pneumococcus
- Purple **rods**: Listeria
- Pink rods in a newborn: E. coli
- Small pink coccobacilli: Haemophilus, now rare where children are vaccinated

Roads in: **blood** (from nose, lung, heart), **neighbours** (ear, sinus, fracture), **nerves** (herpes, rabies).`, b: ['**Pink pairs:** meningococcus. Student, barracks, Hajj, rash, shock.', '[[Purple pairs::fig:in-gram-pneumo~Gram stain of pneumococcus: purple cocci in pairs and short chains.]]: pneumococcus. Adults, no spleen, [[bad ear::fig:in-mastoid~CT, bone window: the left mastoid air cells (arrow) are filled.]].', 'Purple rods, over 50 or pregnant: **Listeria**, often with [[brainstem signs::fig:in-listeria~Listeria in the brainstem (arrows).]].', 'Newborn: group B streptococcus, E. coli. Shunt: skin staphylococci.'], see: [['Meningococcus', 'fig:in-gram-mening~Pink pairs: Gram-negative diplococci.'], ['Pneumococcus', 'fig:in-gram-pneumo~Gram stain of pneumococcus: purple cocci in pairs and short chains.'], ['Infected mastoid', 'fig:in-mastoid~CT, bone window: the left mastoid air cells (arrow) are filled.'], ['Listeria in the brainstem', 'fig:in-listeria~Listeria in the brainstem (arrows).'], ['Name the germ: quiz', 'lab.html#infect/pics/test']], q: {q: 'A woman on chemotherapy has fever, ataxia and a facial palsy. The CSF shows Gram-positive rods. Which drug does she need?', o: ['Ampicillin', 'Ceftriaxone', 'Vancomycin', 'Ciprofloxacin'], a: 'Ampicillin', w: 'This is Listeria, which likes the brainstem. Ceftriaxone does not treat it.'}},
   {h: 'The first hour', v: {f: 'in-csf-pus', cap: 'Pus drips from the spinal needle: pneumococcal meningitis. Normal CSF looks like water.'}, p: `1. Airway, breathing, circulation, **glucose**.
2. **Blood cultures.**
3. **Lumbar puncture**, if it is safe and can be done now.
4. **Dexamethasone and antibiotics**, within one hour of arrival.

**CT before the needle** only with: focal sign, seizure, papilloedema, low or falling consciousness, weak immunity. Then the order is: cultures, **antibiotics**, CT, puncture. Your slides put brain imaging before every puncture. Guidelines today scan only these patients.

| CSF | Cells | Glucose | Protein |
| [[Bacterial::lab.html#infect/csf/b1]] | Hundreds to thousands, **neutrophils** | **Low** | High |
| [[Viral::lab.html#infect/csf/v1]] | Tens to hundreds, lymphocytes | **Normal** | Slightly high |
| [[TB::lab.html#infect/csf/t1]] | Lymphocytes | **Very low** | Very high |

The next lecture about the lumbar puncture shows the needle and the CSF step by step.

! Antibiotics never wait for the CT or the needle.`, b: ['Pus in the needle. Normal CSF is **clear as water**.', 'Cultures, puncture, then drugs: all **within one hour**.', 'Focal sign, seizure, [[swollen discs::fig:ha-papil~Papilloedema in both eyes.]]: cultures, **antibiotics, CT**, then needle.', 'Neutrophils and low glucose: [[bacteria::lab.html#infect/csf/b1]].', 'Lymphocytes: glucose normal is a virus, **very low is** [[TB::lab.html#infect/csf/t1]].'], see: [['Bacterial CSF: read it', 'lab.html#infect/csf/b1'], ['Viral CSF: read it', 'lab.html#infect/csf/v1'], ['TB CSF: read it', 'lab.html#infect/csf/t1'], ['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.'], ['A whole case, door to drug', 'lab.html#infect/cases/c1']], q: {q: 'A man has fever and a stiff neck. Both discs are swollen. Cultures are taken. What comes next?', o: ['Antibiotics, CT, lumbar puncture', 'CT, lumbar puncture, antibiotics', 'Lumbar puncture, CT, antibiotics', 'Lumbar puncture, antibiotics, CT'], a: 'Antibiotics, CT, lumbar puncture', w: 'The discs mean a scan before the needle. The drugs go in before the scan.'}},
   {h: 'Drugs for bacterial meningitis', v: {f: 'in-gram-csf', cap: 'Gram stain of CSF: large pink neutrophils, and tiny dots in pairs between them. Meningococcus grew.'}, p: `| Patient | IV, before the germ is known |
| Child over 1 month, adult | Ceftriaxone + vancomycin |
| **Over 50**, pregnant, weak immunity | The same **+ ampicillin** |
| Newborn | Ampicillin + cefotaxime |
| Confused, seizure | Add **aciclovir** |

- **Ampicillin** is for [[Listeria::fig:in-listeria~Listeria in the brainstem (arrows).]]. Your slides start at 50. NICE and the WHO start at 60.
- **Vancomycin** is for resistant pneumococci. Where these are rare, some guidelines leave it out.

**Dexamethasone** lowers hearing loss, and deaths in pneumococcal disease. Give it **with or just before the first antibiotic**. Your slides: 0.15 mg/kg, 20 minutes before, for 2 to 4 days. Guidelines today: 10 mg every 6 hours for 4 days, and **stop** if the germ is not pneumococcus or Haemophilus.

| Germ | Drug | Days: slides | Days: NICE |
| Meningococcus | Ceftriaxone | 5 to 10 | 5 |
| Pneumococcus | Ceftriaxone, vancomycin | 10 to 14 | 10 |
| Listeria | Ampicillin | 14 to 21 | 21 |
| E. coli | Cefotaxime | 21 | 21 |`, b: ['Adult: **ceftriaxone plus vancomycin**.', 'Over 50, pregnant, weak immunity: add **ampicillin** for [[Listeria::fig:in-listeria~Listeria in the brainstem (arrows).]].', '**Dexamethasone** just before the first antibiotic.', 'Confused or seizing: add **aciclovir**.'], see: [['Listeria in the brainstem', 'fig:in-listeria~Listeria in the brainstem (arrows).'], ['Meningococci in CSF', 'fig:in-gram-csf~Large pink neutrophils and tiny pairs of cocci.'], ['Treatment in depth', 'course.html#infect/4']], q: {q: 'A man of 67 has turbid CSF with 3,200 neutrophils. The Gram stain is not ready. What do you add to ceftriaxone and vancomycin?', o: ['Ampicillin', 'Rifampicin', 'Gentamicin', 'Fluconazole'], a: 'Ampicillin', w: 'At his age Listeria is possible, and ceftriaxone does not treat it.'}},
   {h: 'Protect the others, and watch for harm', v: {f: 'in-rash', cap: 'Meningococcal purpura on both legs. This diagnosis also concerns the family and the room mates.'}, p: `**Meningococcus** can kill by **shock** within hours, sometimes with a soft neck. In shock treat first: fluids, ceftriaxone, intensive care. No puncture now.

- **Droplet isolation** until **24 hours** of effective antibiotic.
- **Notify** public health on suspicion.
- **Close contacts** (same home, same room, kissing): one dose of **ciprofloxacin 500 mg**, or ceftriaxone 250 mg IM in pregnancy, or rifampicin 600 mg twice a day for **2 days**. The slides give rifampicin as a single dose. Guidelines give it for two days.
- **Vaccines:** meningococcal ACWY before **Hajj and Umrah**, at least 10 days before. Pneumococcal without a spleen. Hib in childhood.

| Early harm | Late harm |
| Shock, bleeding into the adrenals | **Hearing loss** (10 to 30%) |
| Brain swelling, seizures, stroke | **Hydrocephalus**: scars block the CSF |
| [[Pus in the ventricles::fig:in-ventriculitis~Diffusion MRI: pus at the back of both ventricles, here in TB meningitis.]], empyema | Epilepsy, poor memory |

Worse again after some days: scan the head. Test the hearing within 4 weeks.`, b: ['Purple rash and low pressure: **treat shock first**, no needle.', 'Isolation: **24 hours** of antibiotic.', 'Room mate: **ciprofloxacin, one dose**.', 'Before Hajj: **ACWY vaccine**.', 'Late: deafness and [[hydrocephalus::anat.html#body/vent/vt:Fourth Ventricle]].'], see: [['Where CSF leaves the brain', 'anat.html#body/vent/vt:Fourth Ventricle'], ['Pus in the ventricles', 'fig:in-ventriculitis~Diffusion MRI: pus at the back of both ventricles, here in TB meningitis.'], ['Case: meningococcal sepsis', 'lab.html#infect/cases/c6']], q: {q: 'A soldier has meningococcal meningitis. His healthy room mate has shared the room all week. What does the room mate get?', o: ['One dose of ciprofloxacin', 'Ampicillin for five days', 'Aciclovir for five days', 'Nothing, he is healthy'], a: 'One dose of ciprofloxacin', w: 'He is a close contact. One dose clears the germ from his nose.'}},
   {h: 'Encephalitis: herpes first, then immune', v: {f: 'in-hsv', cap: 'FLAIR MRI. Herpes simplex: the right medial temporal lobe (A) and insula (B) are bright (red arrows).'}, p: `**Herpes simplex virus (HSV-1)** likes the [[medial temporal lobe::anat.html#body/deep/dp:hippocampus_L]] and the lower frontal lobe. So the patient has fever **and** poor memory, strange smells, wrong words, aggression, seizures.

| Test | Result |
| CSF | Lymphocytes, normal glucose, sometimes red cells |
| **HSV PCR** | The proof. It can be negative in the first 3 days |
| MRI | [[Temporal lobes and insula::fig:in-hsv-dwi~Diffusion MRI in HSV: both temporal lobes, more on the left.]] |
| EEG | Sharp waves over a temporal lobe |

! **Aciclovir 10 mg/kg IV every 8 hours, at once.** Do not wait for MRI or PCR.

Your slides give it until the PCR is negative. Guidelines today: one early negative PCR is not enough. Repeat it when the suspicion stays. Proven HSV: at least 14 days.

What stays behind: poor memory, changed personality, epilepsy. Deafness is **not** typical. It belongs to bacterial meningitis.

**Autoimmune encephalitis:** memory loss, psychosis and seizures over **weeks** (under 3 months), no infection found. Young woman: NMDA receptor antibodies, look for an ovarian teratoma. Older man with a low sodium: LGI1. Steroids, immunoglobulin or plasma exchange.`, b: ['Fever plus a **changed person**: temporal lobe, herpes.', 'Both sides, but uneven: [[HSV on diffusion::fig:in-hsv-dwi~Diffusion MRI in HSV: both temporal lobes, more on the left.]].', '**IV aciclovir now.** PCR and MRI come after.', 'Weeks, psychosis, all tests for germs negative: [[autoimmune::fig:in-limbic~FLAIR, front view: both medial temporal regions are bright (boxes). LGI1 antibodies.]].'], see: [['HSV on diffusion MRI', 'fig:in-hsv-dwi~Diffusion MRI in HSV: both temporal lobes, more on the left.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L'], ['HSV: read the CSF', 'lab.html#infect/csf/h1'], ['Autoimmune, for comparison', 'fig:in-limbic~FLAIR, front view: both medial temporal regions are bright (boxes). LGI1 antibodies.'], ['Encephalitis history', 'osce.html#history/fev/hsv']], q: {q: 'A man had a seizure three days ago and is still confused. CSF: 70 cells, normal glucose. CT is normal. Which drug must start now?', o: ['Aciclovir', 'Ampicillin', 'Vancomycin', 'Ceftriaxone'], a: 'Aciclovir', w: 'Seizure and confusion come from the brain itself. Normal glucose speaks against bacteria.'}},
   {h: 'Slow and special infections', v: {f: 'in-tb-basal', cap: 'MRI after contrast in TB meningitis: thick white exudate fills the space round the base of the brain.'}, p: `| Disease | Recognise it | Treat |
| **TB meningitis** | Weeks, sweats, sixth nerve palsy, drowsy | Four TB drugs for 2 months, then two for 10, and dexamethasone |
| **[[Cryptococcus::fig:in-indiaink~India ink: yeast cells with a clear halo, the capsule.]]** | HIV, weeks of headache, very high pressure | Amphotericin, flucytosine, repeated puncture |
| **[[Toxoplasma::fig:in-toxo-target~Left basal ganglia: rings within rings on T2 (a), bright after contrast (b).]]** | HIV, CD4 under 100, rings in the basal ganglia | Pyrimethamine, sulfadiazine |
| **PML** (JC virus) | HIV or natalizumab, white matter without swelling | Restore immunity |
| **[[Abscess::fig:in-abscess~One patient: bright pus on diffusion (b), a ring after contrast (c), a second abscess (d).]]** | Ear discharge, then headache and ataxia | Drain, cephalosporin and metronidazole |
| **Brucella** | Raw milk, sweats, hearing loss | Ceftriaxone, doxycycline, rifampicin |
| **Rabies** | Bite, tingling at the wound, fear of water | None once symptoms start |

TB: the exudate sits at the **base**. It catches nerves (squint), arteries (stroke) and CSF (hydrocephalus). The stain shows red rods on blue (Ziehl-Neelsen). Under the microscope: **granulomas** with Langhans giant cells.

**Rabies** travels from the bite to the brain **inside the axon, backwards** (retrograde transport). After a bite: wash the wound for 15 minutes, vaccine, immunoglobulin.

! Headache with a focal sign: scan, **no puncture**.`, b: ['**TB:** weeks of illness, sixth nerve palsy, thick exudate at the base.', 'HIV and high pressure: [[Cryptococcus::fig:in-indiaink~India ink: yeast cells with a clear halo, the capsule.]].', 'HIV and rings: [[Toxoplasma::fig:in-toxo-target~Left basal ganglia: rings within rings on T2 (a), bright after contrast (b).]].', 'Ear discharge, then ataxia: [[abscess::fig:in-abscess~One patient: bright pus on diffusion (b), a ring after contrast (c), a second abscess (d).]]. No needle.', 'Rabies climbs **backwards in the axon**.'], see: [['Cryptococcus, India ink', 'fig:in-indiaink~India ink: yeast cells with a clear halo, the capsule.'], ['Toxoplasma', 'fig:in-toxo-target~Left basal ganglia: rings within rings on T2 (a), bright after contrast (b).'], ['Abscess on diffusion', 'fig:in-abscess~One patient: bright pus on diffusion (b), a ring after contrast (c), a second abscess (d).'], ['Tuberculomas', 'lab.html#infect/ring/tbm'], ['Abscess or tumour? Compare', 'lab.html#infect/ring/compare']]},
   {h: 'What the exams ask', v: {f: 'in-csf-normal', cap: 'Normal CSF is clear like water. But clear fluid can still hold hundreds of cells.'}, p: `| The story says | The answer is |
| Student, Umrah, purple rash, shock | Meningococcus |
| Sickle cell, second meningitis | Pneumococcus |
| Newborn, Gram-negative rods | E. coli |
| Over 50, turbid CSF | Ceftriaxone, vancomycin, ampicillin (and dexamethasone) |
| Alert, lymphocytes, normal glucose | Viral meningitis |
| Aggressive, seizure, lymphocytes | HSV encephalitis: IV aciclovir |
| Five weeks, lymphocytes, very low glucose | TB meningitis |
| HIV with CD4 under 40 | Cryptococcus |
| Seizure or papilloedema before the puncture | CT first, antibiotics go on |
| Heroin, fever, murmur, stiff neck | Bacterial meningitis from endocarditis |
| Isolation | 24 hours of antibiotic |
| Infected shunt | Coagulase-negative staphylococci |

Commonest trap: lymphocytes alone do not mean a virus. Look at the **glucose** and at the **weeks**: TB has lymphocytes too.`, see: [['CSF trainer, eleven reports', 'lab.html#infect/csf/b1'], ['Eight whole cases', 'lab.html#infect/cases/c2'], ['Meningitis history', 'osce.html#history/fev/bm']], b: ['Rash and shock: **meningococcus**. Sickle cell: **pneumococcus**.', 'Over 50: add **ampicillin**.', 'Changed person, lymphocytes, normal glucose: **aciclovir**.', 'Weeks, lymphocytes, **very low glucose**: TB.']}],
  k: ['Stiff neck: meninges. Changed person: brain. Focal sign: think of pus.', 'Antibiotics within one hour. They never wait for the CT.', 'Ampicillin for Listeria: old, newborn, pregnant, weak immunity.', 'Fever and a changed person: IV aciclovir now.', 'Low glucose: bacteria, TB or fungus. Normal glucose: virus.'],
  x: [{q: 'A woman of 44 has had headache and weight loss for four weeks. Now she is drowsy with a sixth nerve palsy. CSF: 260 lymphocytes, glucose 18, protein 310 mg/dL. What is it?', o: ['TB meningitis', 'Viral meningitis', 'HSV encephalitis', 'Pneumococcal meningitis'], a: 'TB meningitis', w: 'Weeks, a nerve palsy at the base, lymphocytes and a very low glucose.'}, {q: 'When is the first dose of dexamethasone given in suspected pneumococcal meningitis?', o: ['Just before the first antibiotic', 'After one day of antibiotics', 'When the culture is positive', 'When hearing gets worse'], a: 'Just before the first antibiotic', w: 'It must be there when the bacteria break up and release their toxic material.'}, {q: 'A woman has had ear discharge for six weeks. Now she has fever, headache and left-sided ataxia. What do you do first?', o: ['Scan the head', 'Lumbar puncture', 'EEG', 'Ear drops and review'], a: 'Scan the head', w: 'This is a cerebellar abscess from the ear. A puncture below a mass can cause herniation.'}],
  r: [['NICE NG240. Bacterial meningitis and meningococcal disease. 2024', 'https://www.nice.org.uk/guidance/ng240'], ['WHO guidelines on meningitis. 2025', 'https://www.ncbi.nlm.nih.gov/books/NBK614846/'], ['EAN and ESCMID guideline on encephalitis. Eur J Neurol 2026', 'https://doi.org/10.1111/ene.70647'], ['WHO fact sheet: rabies', 'https://www.who.int/news-room/fact-sheets/detail/rabies']]},
 {t: 'Parkinson disease', m: 16, g: ['Examine for slowness, stiffness and rest tremor', 'Separate Parkinson disease from essential tremor and other look-alikes', 'Choose the first drug by age and need, and keep the patient safe in hospital'], full: [['Movement course, 6 lectures', 'course.html#move'], ['Parkinson station', 'osce.html#exam/pd'], ['Basal ganglia anatomy', 'course.html#anat/8']],
  s: [
   {h: 'What is lost in the brain', v: {f: 'mv-sn', cap: 'Slices of brainstem. Arrowheads: in E and G (healthy) there is a dark band, the substantia nigra, and a dark spot, the locus coeruleus. In D and F (Lewy body disease) they have faded. Parkinson disease loses the same cells.'}, p: `Dark, pigmented cells in the [[substantia nigra::anat.html#stem/5/SNC~SNC]] of the **midbrain** make **dopamine**. They send it to the [[putamen::anat.html#body/deep/dp:putamen_L]] and caudate, which together are the striatum. Dopamine releases the movement that you want.

In Parkinson disease these cells die slowly. Three findings belong together:

| Level | Finding |
| By eye | **Pale substantia nigra** |
| Microscope | Few pigmented neurons. In those that remain, **Lewy bodies** |
| Protein | **Alpha-synuclein** |

A [[Lewy body::fig:mv-lewy~Arrowheads in A and C: round pink Lewy bodies inside cells with brown pigment.]] is a round **pink (eosinophilic)** body with a pale halo, in the **cytoplasm** of the neuron.

Most cases have no known cause (idiopathic). A few families have a fault in the **alpha-synuclein gene**.

The protein also reaches the smell pathway, the gut and the sleep centres. So these may come **years before the tremor**: loss of smell, constipation, acting out dreams, low mood.`, b: ['Healthy: a dark band. Parkinson disease: **pale substantia nigra**.', 'It lies here in the midbrain: [[substantia nigra::anat.html#stem/5/SNC~SNC]].', 'Inside the last cells: [[Lewy bodies::fig:mv-lewy~Arrowheads in A and C: round pink Lewy bodies inside cells with brown pigment.]], made of **alpha-synuclein**.', 'Years before: no smell, constipation, acting out dreams.'], see: [['Substantia nigra on a slice', 'anat.html#stem/5/SNC~SNC'], ['Lewy bodies', 'fig:mv-lewy~Arrowheads in A and C: round pink Lewy bodies inside cells with brown pigment.'], ['Putamen in 3D', 'anat.html#body/deep/dp:putamen_L'], ['The circuit, drawn', 'fig:os-bgc~Drawing. Green arrow: dopamine from the substantia nigra (SNc) to the striatum.']], q: {q: 'A man with a mask-like face and a shuffling gait dies. Round pink bodies lie inside the pigmented cells of his midbrain. Which protein do they contain?', o: ['Alpha-synuclein', 'Beta-amyloid', 'Huntingtin', 'Tau'], a: 'Alpha-synuclein', w: 'These are Lewy bodies. Amyloid and tau belong to Alzheimer disease.'}},
   {h: 'The signs', v: {lab: 'move/tremor/pdrest', cap: 'Real recording: a man with Parkinson disease, hands at rest. Only the right wrist shakes, about four times a second.'}, p: `1. **Bradykinesia. It must be there.** Movements are slow **and get smaller** as they repeat. Test finger taps for ten seconds, one hand at a time.
2. **Rigidity.** The arm resists evenly, in all directions, at every speed. With tremor on top it feels like a **cogwheel**.
3. **Rest tremor**, 4 to 6 a second, thumb against fingers. Ask the patient to count backwards: it grows. It [[fades when the arms go out::lab.html#move/tremor/pdhold]].

Unsteadiness comes **late**.

It **starts on one side**, and that side stays worse.

Look also for: a still face, soft voice, [[small writing::fig:mv-micro~Pen recording. Lower line: the letters shrink as the person writes.]], one arm that does not swing, short shuffling steps, turning in many small steps.

! No tremor does not exclude it. About one patient in three never has a rest tremor.`, b: ['**Rest tremor:** here only the right wrist, four beats a second.', 'Arms out: [[the same man, tremor fades::lab.html#move/tremor/pdhold]].', '**Bradykinesia is required:** slow, and smaller each time.', 'The same thing in writing: [[the letters shrink::fig:mv-micro~Pen recording. Lower line: the letters shrink as the person writes.]].', 'One side first. Still face, small steps, no arm swing.'], see: [['Same man, arms out', 'lab.html#move/tremor/pdhold'], ['Small writing', 'fig:mv-micro~Pen recording. Lower line: the letters shrink as the person writes.'], ['Parkinson station, videos', 'osce.html#exam/pd'], ['The gait', 'osce.html#signs/gpark'], ['Rigidity', 'osce.html#signs/rigid']], q: {q: 'Which sign must be present before you can speak of parkinsonism?', o: ['Bradykinesia', 'Rest tremor', 'Rigidity', 'A still face'], a: 'Bradykinesia', w: 'Parkinsonism is bradykinesia plus rigidity or rest tremor. Tremor alone is not enough.'}},
   {h: 'Parkinson or essential tremor?', v: {lab: 'move/tremor/ethold', cap: 'Real recording: a man with essential tremor holds his arms out. Both wrists shake five to six times a second. At rest they were quiet.'}, p: `The question is not how fast, but **when**.

| | Parkinson disease | Essential tremor |
| Tremor comes | **At rest** | **Arms out, and in action** |
| Side | One side first | Both arms |
| Slow, stiff | Yes | No |
| Writing | Small | Large and shaky |
| Alcohol | No effect | May ease it |
| Family | Rarely | Often |
| First drug | Levodopa and others | **Propranolol** (not in asthma), primidone |

If you still doubt, a **dopamine transporter scan** helps. It is [[normal in essential tremor::fig:mv-dat-et~Two full commas: a person with essential tremor.]] and [[abnormal in Parkinson disease::fig:mv-dat-abn2~A: patient, only two dots remain. B: normal, two commas.]].

A third kind: the tremor that **grows near the target** comes from the cerebellum.`, b: ['Essential tremor: **arms out**, both sides.', 'The same man [[at rest: quiet::lab.html#move/tremor/etrest]].', 'In doubt, scan the dopamine. [[Two commas: normal::fig:mv-dat-et~Two full commas: a person with essential tremor.]].', '[[Two dots: abnormal::fig:mv-dat-abn2~A: patient, only two dots remain. B: normal, two commas.]]. The tail of the comma goes first.'], see: [['Essential tremor at rest', 'lab.html#move/tremor/etrest'], ['Parkinson at rest', 'lab.html#move/tremor/pdrest'], ['Normal dopamine scan', 'fig:mv-dat-et~Two full commas: a person with essential tremor.'], ['Abnormal dopamine scan', 'fig:mv-dat-abn2~A: patient, only two dots remain. B: normal, two commas.'], ['Spirals in essential tremor', 'fig:mv-spiral~Three people traced the printed spiral. The blue line waves.']], q: {q: 'A woman spills her tea. Both hands shake when she holds the cup, and they are quiet in her lap. Her steps are normal. What is it?', o: ['Essential tremor', 'Parkinson disease', 'Cerebellar disease', 'Huntington disease'], a: 'Essential tremor', w: 'Action tremor on both sides, without slowness or stiffness.'}},
   {h: 'Is it really Parkinson disease?', v: {f: 'mv-psp-hum', cap: 'MRI from the side in progressive supranuclear palsy. The midbrain (large open arrow) is thin above a normal pons: the head of a hummingbird.'}, p: `The diagnosis is made **at the bedside**. No blood test or MRI proves it. A large, clear effect of **levodopa** supports it. These signs speak for another disease:

| You find | Think of |
| A new drug, both sides equal | **Drug-induced:** haloperidol, risperidone, **metoclopramide** |
| Early falls backwards, cannot look **down** | Progressive supranuclear palsy (PSP) |
| Early fainting, bladder failure | Multiple system atrophy (MSA) |
| Dementia and visions from the start | Lewy body dementia |
| Only the legs, magnetic steps, incontinence | [[Normal pressure hydrocephalus::fig:dm-nph~Wide ventricles (A), tight grooves at the top (B).]], vessels |
| **Under 50** | **Wilson disease**: test copper, look at the cornea |

First step for every patient: **read the drug list.**

! After some years dementia can join Parkinson disease. If dementia comes first, or within one year, it is called Lewy body dementia.`, b: ['Early falls, cannot look down: **PSP**, thin midbrain.', 'Early fainting and bladder failure: [[MSA::fig:mv-hcb~MRI of the pons in two people with MSA: a pale cross.]].', 'Same on both sides, new drug: **metoclopramide, haloperidol**.', 'Young patient: exclude [[Wilson disease::fig:mv-kf-slit~A golden-brown ring of copper at the edge of the cornea.]].'], see: [['Cross in the pons: MSA', 'fig:mv-hcb~MRI of the pons in two people with MSA: a pale cross.'], ['Copper ring: Wilson', 'fig:mv-kf-slit~A golden-brown ring of copper at the edge of the cornea.'], ['Hydrocephalus', 'fig:dm-nph~Wide ventricles (A), tight grooves at the top (B).'], ['Name the movement: patients', 'lab.html#move/cases/back']], q: {q: 'A woman is slow and stiff on both sides. She has taken metoclopramide for a year. What do you do first?', o: ['Stop the metoclopramide', 'Start levodopa', 'Dopamine transporter scan', 'Deep brain stimulation'], a: 'Stop the metoclopramide', w: 'It blocks dopamine receptors. Most people recover within months.'}},
   {h: 'The first drug', v: {f: 'os-bgc', cap: 'Drawing of the circuit. Green arrow: dopamine from the substantia nigra (SNc) to the striatum. This is what the tablets replace.'}, p: `No drug slows the disease. We treat what troubles the patient. Exercise helps from the first day.

| Drug | How it works | Good | Bad |
| **Levodopa** + carbidopa | Becomes dopamine in the brain | Strongest | Dyskinesia after years |
| **Dopamine agonist**: ropinirole, pramipexole | Acts on the receptor | Less dyskinesia | **Gambling**, sudden sleep, visions |
| **MAO-B inhibitor**: rasagiline | Slows the breakdown | Once a day | Weak |

**Why carbidopa?** Dopamine cannot cross the blood-brain barrier, but levodopa can. Carbidopa stops the change to dopamine outside the brain. So there is more effect and less nausea.

**How to choose**

- **Older**, or daily life is disturbed: **levodopa**.
- **Young** with mild signs: a **dopamine agonist** is the answer in the exam. Guidelines are less strict: NICE offers levodopa at any age when quality of life suffers, and a free choice when it does not.
- Trihexyphenidyl (anticholinergic): avoid. It confuses older people.`, b: ['The green arrow is **dopamine**. The tablets replace it.', 'Older or disabled: **levodopa with carbidopa**.', 'Young and mild: **dopamine agonist**, for example ropinirole.', 'Before an agonist, warn about **gambling, shopping, sudden sleep**.'], see: [['The loss on a scan', 'fig:mv-dat-abn2~A: patient, only two dots remain. B: normal, two commas.'], ['Where levodopa works', 'anat.html#body/deep/dp:putamen_L'], ['Treatment in depth', 'course.html#move/3']], q: {q: 'A man of 74 with mild memory trouble can no longer dress himself because of Parkinson disease. Which first drug?', o: ['Levodopa with carbidopa', 'Trihexyphenidyl', 'Pramipexole', 'Entacapone'], a: 'Levodopa with carbidopa', w: 'It is the strongest and causes fewer visions than an agonist. Entacapone works only together with levodopa.'}},
   {h: 'After some years', v: {f: 'mv-dbs', cap: 'X-ray of the skull (A) and CT (B). Red arrows: one electrode on each side, aimed at the subthalamic nucleus.'}, p: `The effect of levodopa becomes uneven.

| Problem | What you see | What you do |
| **Wearing-off** | Slow again before the next dose | Smaller doses more often, or add **entacapone**, MAO-B inhibitor, agonist |
| **Dyskinesia** | Flowing, twisting movements at the peak | Lower single doses, add **amantadine** |
| Freezing | Feet stick at a door | Step over a line, a beat |

**Deep brain stimulation** when tablets can no longer control "off" time and dyskinesia. Electrodes go to the [[subthalamic nucleus::anat.html#stem/2/STh~STh]] or the pallidum.

- Good candidate: **still responds to levodopa**, no dementia.
- It does not help falls, speech or memory.

Entacapone for dyskinesia is a trap: it makes each dose longer and the movements stronger.`, b: ['Dyskinesia that tablets cannot control: **deep brain stimulation**.', 'The target: [[subthalamic nucleus::anat.html#stem/2/STh~STh]].', 'Slow before the next dose: **wearing-off**. Add **entacapone**.', 'Dyskinesia at the peak: lower single doses, **amantadine**.', 'Ask about [[a box in the chest::fig:mv-pump~Chest X-ray: stimulator (solid arrow) and its wires (dashed arrow).]] before an MRI.'], see: [['Target in the brainstem', 'anat.html#stem/2/STh~STh'], ['The battery in the chest', 'fig:mv-pump~Chest X-ray: stimulator (solid arrow) and its wires (dashed arrow).']]},
   {h: 'Keep the patient safe', v: {f: 'dm-dat', cap: 'Dopamine scans. A: normal. B to E: few dopamine endings left. With so little, a missed dose or a drug that blocks dopamine does harm.'}, p: `! **Never stop levodopa suddenly.** The patient can become rigid, hot and confused, like in neuroleptic malignant syndrome. This happens on wards, when he is "nil by mouth".

| Problem | Give | **Never give** |
| Nausea | Domperidone or ondansetron, after an ECG | Metoclopramide, prochlorperazine |
| Agitation | Find the cause first | **Haloperidol** |
| Visions | Treat infection, reduce drugs, then quetiapine or clozapine | Olanzapine, haloperidol |
| Cannot swallow | Levodopa by tube, or a rotigotine patch | No drug at all |

Give each dose at the **home times**.

Ask at each visit about **low blood pressure on standing**, sleep, bowel, mood, memory and gambling. Dementia: rivastigmine.`, b: ['**Never stop levodopa suddenly.**', 'Home times, not ward times. Cannot swallow: tube or patch.', 'Never **haloperidol** or **metoclopramide**.', 'Visions: look for infection first. Then quetiapine or clozapine.'], see: [['Case: frozen after surgery', 'lab.html#move/cases/ward'], ['Tremor history', 'osce.html#history/tremor/pd']], q: {q: 'A man with Parkinson disease vomits after an operation. Which drug must he not get?', o: ['Metoclopramide', 'Ondansetron', 'Domperidone', 'Paracetamol'], a: 'Metoclopramide', w: 'It blocks dopamine in the brain and makes him stiff.'}},
   {h: 'What the exams ask', v: {f: 'mv-sn', cap: 'The exam picture. E and G: healthy, dark cells. D and F: the dark cells have faded.'}, p: `| The story says | The answer is |
| Two midbrain slices, one is pale | Parkinson disease, substantia nigra |
| Inclusions in the pigmented cells | Lewy bodies |
| Protein in the Lewy body | Alpha-synuclein |
| Tremor of one hand, two years later slow and stiff | Idiopathic Parkinson disease |
| Older patient, first drug | Levodopa |
| Patient of 25, first drug | Dopamine agonist (ropinirole). Exclude Wilson disease |
| Dyskinesia, tablets no longer control it | Deep brain stimulation |
| Wearing-off on levodopa | Add entacapone |

Learn one pair for each disease: **place and protein**.

| Disease | Place | Protein |
| Parkinson | Substantia nigra | Alpha-synuclein |
| Alzheimer | Hippocampus, cortex | Beta-amyloid, tau |
| Huntington | Caudate | Huntingtin |

Commonest trap: the basal ganglia or caudate as the place of the **Lewy bodies**. The signs come from there, but the cells die in the **substantia nigra**.`, see: [['Lewy bodies', 'fig:mv-lewy~Arrowheads in A and C: round pink Lewy bodies inside cells with brown pigment.'], ['Look and name it: quiz', 'lab.html#move/pics/test'], ['Parkinson station', 'osce.html#exam/pd']], b: ['Pale midbrain: **substantia nigra, Parkinson disease**.', '[[Lewy body::fig:mv-lewy~Arrowheads in A and C: round pink Lewy bodies inside cells with brown pigment.]]: **alpha-synuclein**.', 'Old: **levodopa**. Young: **dopamine agonist**.', 'Dyskinesia out of control: **deep brain stimulation**.']}],
  k: ['Bradykinesia plus rigidity or rest tremor, one side first.', 'Pale substantia nigra, Lewy bodies, alpha-synuclein.', 'Tremor at rest: Parkinson. Tremor with arms out: essential tremor.', 'Levodopa is strongest. Warn about gambling before an agonist.', 'Never stop levodopa suddenly. No haloperidol, no metoclopramide.'],
  x: [{q: 'A man of 62 has a tremor of the right hand in his lap. Finger taps on the right get smaller. Two years ago only the thumb shook. What is it?', o: ['Idiopathic Parkinson disease', 'Progressive supranuclear palsy', 'Drug-induced parkinsonism', 'Essential tremor of both arms'], a: 'Idiopathic Parkinson disease', w: 'One side first, rest tremor and bradykinesia. The others are usually on both sides.'}, {q: 'On levodopa for nine years, a woman still improves with each dose. But she has hours of dyskinesia and hours of "off" despite many changes. She has no dementia. What next?', o: ['Deep brain stimulation', 'Haloperidol', 'Higher single doses', 'Trihexyphenidyl'], a: 'Deep brain stimulation', w: 'She still responds to levodopa and has no dementia: a good candidate.'}, {q: 'A careful man has lost his savings in online games since he began a new drug for Parkinson disease. Which drug?', o: ['Pramipexole', 'Rasagiline', 'Carbidopa', 'Entacapone'], a: 'Pramipexole', w: 'Dopamine agonists carry the highest risk of impulse control disorder. Reduce it slowly.'}],
  r: [['NICE NG71. Parkinson disease in adults', 'https://www.nice.org.uk/guidance/ng71'], ['Postuma et al. MDS diagnostic criteria. Mov Disord 2015', 'https://doi.org/10.1002/mds.26424'], ['German guideline on Parkinson disease. 2024', 'https://doi.org/10.1186/s42466-024-00325-4'], ['AAN guideline: early Parkinson disease. Neurology 2021', 'https://doi.org/10.1212/WNL.0000000000012868']]},
 {t: 'Alzheimer disease and dementia', m: 18, g: ['Exclude delirium and causes that can be treated', 'Recognise Alzheimer disease in the story, on MRI and under the microscope', 'Separate the other dementias and Huntington disease'], full: [['Dementia course, 6 lectures', 'course.html#dementia'], ['Memory history', 'osce.html#history/mem'], ['Chorea and Huntington', 'course.html#move/5']],
  s: [
   {h: 'Delirium or dementia?', v: {f: 'dm-bladder', cap: 'Ultrasound of the bladder: the black space is 600 mL of urine. This man became violently confused after surgery. After a catheter he cleared.'}, p: `**Dementia** is a decline in thinking that takes away **independence**: money, medicines, cooking. With normal daily life it is only **mild cognitive impairment**.

First exclude **delirium**. It is an emergency.

| | Delirium | Dementia |
| Start | Hours to days | Months to years |
| Attention | **Poor** | Good at first |
| Alertness | Changed, goes up and down | Normal |
| Cause | Illness, drug, withdrawal | Brain disease |

**Test attention first:** months of the year backwards. The [[4AT::lab.html#dementia/bed]] takes two minutes; 4 or more points to delirium.

Search for **several** causes: drugs (anticholinergics, sleeping tablets, opioids), infection, **full bladder**, constipation, pain, sodium, glucose, oxygen, subdural haematoma.

Ask a relative two things: **what came first, and how fast?**

! The quiet patient who sleeps all day is the delirium that everybody misses.`, b: ['Confused since yesterday? **Delirium.** Here the cause was a full bladder.', 'Test **attention** first: months backwards, or the [[4AT::lab.html#dementia/bed]].', 'Delirium: days, goes up and down. Dementia: years, steady.', 'Dementia means **loss of independence**. Ask about bills and cooking.'], see: [['Score the 4AT', 'lab.html#dementia/bed'], ['Four failed clocks', 'fig:dm-clock2~Clocks that failed the test, from no hands to no clock at all.'], ['EEG in a toxic delirium', 'fig:dm-triphasic~A burst of large waves in every row (arrow). A drug caused it.'], ['Delirium history', 'osce.html#history/mem/del']], q: {q: 'A woman of 82 with known dementia was talkative on Monday. On Wednesday she is sleepy and cannot follow a question. What is this?', o: ['Delirium', 'Faster dementia', 'Depression', 'Normal ageing'], a: 'Delirium', w: 'Dementia does not change in two days. Look for infection, drugs and a full bladder.'}},
   {h: 'Causes you can treat', v: {f: 'dm-csdh', cap: 'CT of a man of 58 with one month of poor memory: a dark subdural collection on the right (left side of the picture) pushes the brain across the midline.'}, p: `Every patient with new dementia gets:

- **Blood:** count, sodium, calcium, glucose, kidney, liver, **TSH, B12**
- **One scan** of the brain, MRI if possible
- Drug list, mood, hearing and sight
- HIV and syphilis tests when the story fits

| Cause | Clue |
| **Chronic subdural** | Weeks, headache, falls, anticoagulants |
| **Normal pressure hydrocephalus** | **Walking first**, then thinking, then bladder |
| B12 deficiency, low thyroid | Numb feet; slow and cold |
| Depression | "I do not know", low mood |
| Frontal tumour | Changed character |
| Wernicke (low thiamine) | Alcohol or vomiting, eye signs, ataxia. Give thiamine IV |
| Autoimmune (LGI1) | Weeks, low sodium, jerks of face and arm |

**Big ventricles: two meanings.** Big ventricles **and wide grooves**: brain tissue is lost and CSF fills the space. This is **hydrocephalus ex vacuo**; the pressure is normal and a shunt does not help. Big ventricles with [[tight grooves at the top::fig:dm-nph~A: wide ventricles. B: the red lines point to tight grooves at the top and wide fissures at the side.]]: a CSF problem.`, b: ['One month of poor memory: **a subdural**. Always one scan.', 'Blood: **TSH and B12**.', 'Walking, thinking, bladder: [[normal pressure hydrocephalus::fig:dm-nph~A: wide ventricles. B: the red lines point to tight grooves at the top and wide fissures at the side.]].', 'Wide ventricles and wide grooves: [[lost tissue::fig:dm-mta4~An older study participant: very small hippocampi, wide ventricles, wide grooves.]], **ex vacuo**.'], see: [['Normal pressure hydrocephalus', 'fig:dm-nph~A: wide ventricles. B: the red lines point to tight grooves at the top and wide fissures at the side.'], ['Atrophy: wide everywhere', 'fig:dm-mta4~An older study participant: very small hippocampi, wide ventricles, wide grooves.'], ['Frontal tumour, before and after', 'fig:dm-mening~A frontal meningioma that looked like a mood disorder. Bottom: after surgery.'], ['Case: feet stuck to the floor', 'lab.html#dementia/cases/magnet']], q: {q: 'A man of 81 has lost memory slowly for eight years. MRI: large ventricles and wide grooves. No headache, normal discs. Why are the ventricles large?', o: ['Brain tissue is lost', 'The aqueduct is blocked', 'Too much CSF is made', 'CSF is not absorbed'], a: 'Brain tissue is lost', w: 'Hydrocephalus ex vacuo. Ventricles and grooves are wide together, and the pressure is normal.'}},
   {h: 'Alzheimer disease: under the microscope', v: {f: 'dm-plaques', cap: 'Brown stains. A: amyloid plaques, outside the cells. B: tau tangles, inside neurons. C: Lewy body disease. D: TDP-43. C and D often come with Alzheimer disease.'}, p: `| | **Plaque** | **Tangle** |
| Protein | **Beta-amyloid (Aβ)** | **Tau** |
| Where | **Outside** the neuron | **Inside** the neuron |
| Looks like | Round, pink-red with Congo red, swollen nerve ends round it | Flame |
| Time | First, many years before symptoms | Later. **Follows the symptoms** |

Tau starts in the [[hippocampus::anat.html#body/deep/dp:hippocampus_L]] region and [[spreads over the cortex::fig:dm-tau~Tau PET. Top: healthy. Middle: mild impairment. Bottom: dementia.]].

Two more names for the exam, both in the hippocampus:

- **Hirano bodies:** bright pink **rods** of actin
- **Granulovacuolar bodies:** small holes with a dark grain

**Risk:** age above all. **APOE ε4** raises the risk. Rare families have a fault in APP, PSEN1 or PSEN2 and become ill young.

High blood pressure, diabetes, hearing loss, smoking and little schooling also raise the risk of dementia. These can be changed.`, b: ['**Plaque:** beta-amyloid, **outside** (A). **Tangle:** tau, **inside** (B).', 'Symptoms follow **tau**: [[it spreads over the cortex::fig:dm-tau~Tau PET. Top: healthy. Middle: mild impairment. Bottom: dementia.]].', 'It starts near the [[hippocampus::anat.html#body/deep/dp:hippocampus_L]].', 'Pink rods in the hippocampus: **Hirano bodies**.'], see: [['Tau spreads (PET)', 'fig:dm-tau~Tau PET. Top: healthy. Middle: mild impairment. Bottom: dementia.'], ['Amyloid PET', 'fig:dm-amyloid~Top row negative, bottom row positive.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L']], q: {q: 'A flame-shaped body lies inside a cortical neuron of a woman with dementia. Which protein is it?', o: ['Tau', 'Beta-amyloid', 'Alpha-synuclein', 'Huntingtin'], a: 'Tau', w: 'Inside and flame-shaped: a tangle. Beta-amyloid lies outside the cells.'}},
   {h: 'Alzheimer disease: the patient', v: {f: 'dm-mta0', cap: 'MRI, view from the front, an older person in a study. The hippocampi, low on each side, are full. Compare the next picture.'}, p: `Slow and steady, over years:

1. **New memories** fail: the same question five times. A hint does not help, because nothing was stored.
2. Then words, **places** and plans: lost on known roads, bills unpaid, gas left on.
3. Then dressing, washing, recognising family.

Walking and the neurological examination are **normal early**. Early falls, visions or stiffness mean another disease.

**MRI:** [[small hippocampi::fig:dm-mta4~An older study participant: very small hippocampi, wide ventricles, wide grooves.]], later the whole cortex. A normal MRI does not exclude it.

**EEG:** not a test for dementia. Often [[slow::lab.html#dementia/eeg/ad]], but it may be normal.

**Proof in life**, when it changes the treatment: CSF (low Aβ42, high p-tau) or [[amyloid PET::fig:dm-amyloid~Top row negative, bottom row positive.]].

Test memory, language, space and planning. School years change every score.`, b: ['First the normal picture: the hippocampus is **full**.', 'Alzheimer disease: [[small hippocampi, wide spaces::fig:dm-mta4~An older study participant: very small hippocampi, wide ventricles, wide grooves.]].', 'The story: **new memories** first. Hints do not help.', 'Then lost on known roads, bills, gas left on.', 'Walking is **normal early**.'], see: [['Shrunken hippocampi', 'fig:dm-mta4~An older study participant: very small hippocampi, wide ventricles, wide grooves.'], ['Parietal atrophy too', 'fig:dm-admri~A: small hippocampi. B, C: atrophy of the parietal lobe (arrows).'], ['Amyloid PET', 'fig:dm-amyloid~Top row negative, bottom row positive.'], ['EEG: slow background', 'lab.html#dementia/eeg/ad'], ['Case: a retired teacher', 'lab.html#dementia/cases/teacher']]},
   {h: 'The other dementias', v: {f: 'dm-dat', cap: 'Dopamine scans. A: normal, two commas. B to E: abnormal, as in Lewy body dementia.'}, p: `| Dementia | What comes first | Scan |
| **Lewy body** | **Visions**, good and bad days, acting out dreams, stiffness | Low dopamine |
| **Vascular** | Sudden or in steps, slow thinking, weak side | [[White matter::fig:dm-fazpv~FLAIR: white matter damage, grade 1 to 3.]], infarcts |
| **Frontotemporal** | **Behaviour** or language, before 65 | [[Frontal, temporal::fig:dm-ftdpet~Colour shows lost sugar use: frontal lobes, right more than left.]] |
| **Creutzfeldt-Jakob** | **Weeks**, jerks, ataxia | [[Bright cortex on diffusion::fig:dm-cjdribbon~Diffusion MRI: the cortex is bright like a ribbon (arrows).]] |

- **Lewy body dementia:** haloperidol can kill. Use donepezil or rivastigmine.
- **Vascular:** treat blood pressure, diabetes, smoking. It often comes together with Alzheimer disease.
- **Frontotemporal:** round tau bodies (Pick bodies) or TDP-43. Memory tests may be normal.
- **Creutzfeldt-Jakob:** a prion, a wrongly folded protein. The cortex looks like a sponge. No treatment.`, b: ['Visions and stiffness: **Lewy body**. No haloperidol.', 'In steps, with infarcts: [[vascular::fig:dm-fazpv~FLAIR: white matter damage, grade 1 to 3.]].', 'Behaviour first, under 65: [[frontotemporal::fig:dm-ftdpet~Colour shows lost sugar use: frontal lobes, right more than left.]].', 'Weeks and jerks: [[Creutzfeldt-Jakob::fig:dm-cjdribbon~Diffusion MRI: the cortex is bright like a ribbon (arrows).]].'], see: [['White matter, three grades', 'fig:dm-fazpv~FLAIR: white matter damage, grade 1 to 3.'], ['Frontal loss on PET', 'fig:dm-ftdpet~Colour shows lost sugar use: frontal lobes, right more than left.'], ['Ribbon of a prion disease', 'fig:dm-cjdribbon~Diffusion MRI: the cortex is bright like a ribbon (arrows).'], ['Case: children in the room', 'lab.html#dementia/cases/visitors'], ['Case: the polite man who changed', 'lab.html#dementia/cases/shop']], q: {q: 'A man with dementia sees small children in his room, acts out his dreams and walks stiffly. Which drug is dangerous for him?', o: ['Haloperidol', 'Rivastigmine', 'Donepezil', 'Melatonin'], a: 'Haloperidol', w: 'This is Lewy body dementia. Antipsychotics can cause severe rigidity and death.'}},
   {h: 'Treatment of Alzheimer disease', v: {f: 'dm-avblock', cap: 'ECG of a woman of 72 on galantamine: complete heart block, about 40 beats a minute. The drug raises the effect of acetylcholine on the heart.'}, p: `| Drug | When | Watch |
| **Cholinesterase inhibitor:** donepezil, rivastigmine, galantamine | Mild to moderate | **Slow pulse**, fainting, asthma, ulcer, diarrhoea |
| **Memantine** (blocks NMDA receptors) | Moderate to severe | Kidney |
| **Amyloid antibody:** lecanemab, donanemab | Mild, amyloid proved | Brain swelling and bleeding (ARIA) |

Donepezil: 5 mg in the evening, 10 mg after 4 to 6 weeks. The gain is small. These drugs do not stop the disease. Antibodies slow it a little. Lecanemab was registered in Saudi Arabia in 2025, only for people with no or one APOE ε4 copy.

! Take the **pulse and an ECG** before a cholinesterase inhibitor.

**New agitation** is delirium or pain until you have shown otherwise. An antipsychotic is the last step: lowest dose, short time.

Care: safe cooking and driving, hearing aids, plans and wishes early, and help for the **family**.`, b: ['Before donepezil: **pulse and ECG**. This is why.', 'Mild to moderate: donepezil. Moderate to severe: **memantine**.', 'Antibodies: early disease, amyloid proved, [[risk of swelling and bleeding::fig:dm-aria~A, C: swelling on FLAIR. B, D: blood (arrows).]].', 'New agitation: look for **pain, bladder, infection**.'], see: [['ARIA: swelling and blood', 'fig:dm-aria~A, C: swelling on FLAIR. B, D: blood (arrows).'], ['Treatment in depth', 'course.html#dementia/6']], q: {q: 'A man with Alzheimer disease has fainted twice since he started donepezil. His pulse is 38. What first?', o: ['Stop donepezil, ECG', 'Add memantine', 'Raise the dose', 'EEG'], a: 'Stop donepezil, ECG', w: 'It slows the heart and can cause heart block.'}},
   {h: 'Huntington disease', v: {f: 'mv-hd', cap: 'MRI, early-onset (juvenile) Huntington disease. D, view from the front: the heads of the caudate are flat, so the front horns of the ventricles are wide and square.'}, p: `A disease of the **basal ganglia** that the exams put beside Alzheimer disease.

- **Who:** usually 30 to 50 years, **a parent had it**.
- **Signs:** [[chorea::osce.html#signs/gchor]], which is quick, irregular, dancing movement. Irritability, low mood and poor planning, often **before** the chorea. Later dementia.
- **Place:** neurons of the [[caudate::anat.html#body/deep/dp:caudate_L]] and putamen that use **GABA**. The brake on movement is lost.
- **Scan:** small caudate, wide front horns.

| Genetics | |
| Inheritance | **Autosomal dominant**: each child 50% |
| Fault | **CAG repeat** too long, huntingtin gene, **chromosome 4** |
| Number | 40 or more: disease. 36 to 39: possible |
| Anticipation | The repeat grows, above all from the **father**: earlier and worse |

No cure. Chorea that troubles the patient: tetrabenazine, but **not with depression** that is poorly controlled.

! A healthy relative needs **genetic counselling before** the test.`, b: ['**Caudate** lost: front horns wide and square.', 'Here it lies: [[the caudate beside the ventricle::anat.html#body/deep/dp:caudate_L]].', 'Chorea, mood change, **a parent with the same**.', '**CAG repeat, chromosome 4**, autosomal dominant, 50%.', 'Counselling **before** the gene test.'], see: [['Caudate in 3D', 'anat.html#body/deep/dp:caudate_L'], ['Choreic gait', 'osce.html#signs/gchor'], ['Case: the man who fidgets', 'lab.html#move/cases/fidget'], ['Coronal drawing', 'fig:os-bg~Drawing: the caudate lies beside the lateral ventricle.']], q: {q: 'A woman of 47 has jerky movements and poor planning. Her father died of the same illness at 52. What does the laboratory look for?', o: ['CAG repeats on chromosome 4', 'HLA-DR2 on chromosome 6', 'Copper genes on chromosome 13', 'APOE on chromosome 19'], a: 'CAG repeats on chromosome 4', w: 'Huntington disease: the huntingtin gene at 4p16.3.'}},
   {h: 'What the exams ask', v: {f: 'dm-plaques', cap: 'A: plaques outside, amyloid. B: tangles inside, tau.'}, p: `| The story says | The answer is |
| 78, bills, lost while driving, gas left on | Alzheimer disease |
| Cortex: plaques and tangles | Alzheimer disease |
| Core of the plaque | Beta-amyloid |
| Flame inside the neuron | Tau |
| Pink rods in the hippocampus | Hirano bodies |
| Large ventricles, wide grooves, no headache | Hydrocephalus ex vacuo |
| Chorea and a small caudate | Huntington disease |
| Father and aunt had it, died early | Huntington disease, CAG repeat |
| Creutzfeldt cells, glassy cytoplasm | **Multiple sclerosis** |

Commonest trap: **Creutzfeldt cells**. They are swollen astrocytes in an active MS plaque. They do not mean Creutzfeldt-Jakob disease.`, see: [['Look and name it: quiz', 'lab.html#dementia/pics/test'], ['Caudate atrophy', 'fig:mv-hd~D: flat caudate, wide front horns.'], ['Alzheimer history', 'osce.html#history/mem/ad']], b: ['Outside: **amyloid plaque**. Inside: **tau tangle**.', 'Hirano bodies: **Alzheimer disease**.', 'Chorea and [[a flat caudate::fig:mv-hd~D: flat caudate, wide front horns.]]: **Huntington, CAG**.', 'Creutzfeldt cells: **MS**, not a prion.']}],
  k: ['Sudden and fluctuating: delirium. Slow and steady: dementia.', 'Every new dementia: TSH, B12, one scan.', 'Amyloid outside, tau inside, hippocampus first.', 'Visions: Lewy body. Behaviour: frontotemporal. Weeks: prion or a cause you can treat.', 'Huntington: caudate, CAG repeat, chromosome 4, dominant.'],
  x: [{q: 'A man of 74 has had worse walking for a year, then poor memory and wet trousers. His feet seem stuck to the floor. MRI: large ventricles, tight grooves at the top. What is it?', o: ['Normal pressure hydrocephalus', 'Alzheimer disease, early stage', 'Small vessel disease', 'Parkinson disease'], a: 'Normal pressure hydrocephalus', w: 'Walking first, then thinking, then bladder. A shunt helps the walking most.'}, {q: 'A bank clerk of 56 steals, eats only sweets and does not care that his wife is ill. His memory test is normal. Which dementia?', o: ['Frontotemporal', 'Alzheimer', 'Lewy body', 'Vascular'], a: 'Frontotemporal', w: 'Behaviour and empathy go first, and memory is kept.'}, {q: 'A man of 43 is irritable and has writhing movements. MRI shows wide front horns with flat side walls. Which structure has shrunk?', o: ['Caudate nucleus', 'Hippocampus', 'Substantia nigra', 'Thalamus'], a: 'Caudate nucleus', w: 'The caudate forms the side wall of the front horn. This is Huntington disease.'}],
  r: [['NICE NG97. Dementia', 'https://www.nice.org.uk/guidance/ng97'], ['NICE CG103. Delirium', 'https://www.nice.org.uk/guidance/cg103'], ['Revised criteria for Alzheimer disease. 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11350039/'], ['Differential diagnosis of chorea: German guideline. 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10666412/']]},
 {t: 'Lumbar puncture and CSF', m: 17, g: ['Decide who needs the needle, and who needs a CT first', 'Explain the level and do the steps in order', 'Read a CSF report and a bloody tap'], full: [['Lumbar puncture and CSF, full lecture', 'course.html#infect/3'], ['CSF trainer', 'lab.html#infect/csf/b1'], ['High and low pressure', 'course.html#headache/6']],
  s: [
   {h: 'Why, and when not', v: {f: 'in-csf-pus', cap: 'Pus drips from a spinal needle: pneumococcal meningitis. One look at the fluid made the diagnosis.'}, p: `| Do it for | You look for |
| **Meningitis, encephalitis** | Cells, glucose, germs |
| **Subarachnoid haemorrhage** with a normal CT | Yellow colour |
| **Multiple sclerosis** | Oligoclonal bands |
| Guillain-Barré syndrome | High protein, few cells |
| **Idiopathic intracranial hypertension** | The pressure |
| Normal pressure hydrocephalus | Does walking improve after 30 to 50 mL? |
| Treatment | Spinal anaesthesia, chemotherapy, lowering the pressure |

**Do not do it**

- **Mass** in the brain, or signs that the brain is about to move down (herniation)
- **Infected skin** at the place of the needle
- **Bleeding risk:** platelets too low, INR high, anticoagulants
- Shock, unsafe breathing, spreading purpura, or during a seizure: treat first

**How low is too low?** Your slides and the exam say platelets **under 50,000**. The British neurologists (2026) accept **over 40,000** and an INR **under 1.5**. Aspirin does not need to be stopped.`, b: ['Most urgent reason: **meningitis**. This is pus.', 'Also: haemorrhage with normal CT, MS, high pressure.', 'Never through **infected skin**, or below a **mass**.', 'Platelets **under 50,000** or a high INR: stop and correct.'], see: [['Normal CSF', 'fig:in-csf-normal~Normal CSF is clear like water.'], ['Yellow CSF', 'fig:in-csf-xantho~Left: yellow (xanthochromia). Right: normal.'], ['When not: a mass', 'fig:in-abscess~Brain abscess: bright on diffusion (b), ring after contrast (c).']], q: {q: 'Suspected meningitis, normal CT. Platelets 34,000, INR 1.1, glucose 210 mg/dL, white cells 19,000. What makes the puncture unsafe?', o: ['The platelets', 'The INR', 'The glucose', 'The white cells'], a: 'The platelets', w: 'Under 50,000 (or 40,000 by newer advice) a bleed can press on the nerve roots.'}},
   {h: 'Who needs a CT first?', v: {f: 'in-hsv-ct', cap: 'CT: the right side is swollen (red arrows) and pushes the midline by 11.2 mm. With a brain like this, no needle.'}, p: `CSF under the brain holds it up. If there is a mass and you take CSF from below, the brain can be pulled **down through the skull opening**.

**CT first** if there is one of these:

- new **focal sign**, or a new **seizure**
- **papilloedema**, or abnormal pupils
- **low or falling consciousness**
- **weak immunity** (HIV, transplant), known tumour, risk of an abscess

Nobody else needs a scan before the needle. An alert patient with fever, a stiff neck and no focal sign: **puncture now**.

Your slides put imaging before every puncture. Guidelines today choose these patients only.

! In suspected meningitis the order is: **blood cultures, antibiotics, CT, puncture**. The drugs never wait. Cells, glucose and PCR stay abnormal for hours after the first dose.`, b: ['**Shift or mass: no needle.**', 'Before you ask for the needle, look at the [[discs::fig:ha-papil~Papilloedema in both eyes.]].', 'CT first: focal sign, seizure, drowsy, weak immunity.', 'Alert, no focal sign: puncture now, **no CT**.', 'Cultures, **antibiotics**, CT, then the needle.'], see: [['Papilloedema', 'fig:ha-papil~Papilloedema in both eyes.'], ['Where the brain can go down', 'anat.html#body/vent/vt:Fourth Ventricle'], ['How to look at the discs', 'osce.html#exam/eyes']], q: {q: 'A man has fever and a stiff neck. Before the puncture he has a seizure. Antibiotics are running. What next?', o: ['CT, and go on with antibiotics', 'Puncture now, without a CT', 'Stop antibiotics until the puncture', 'MRI next week'], a: 'CT, and go on with antibiotics', w: 'A seizure can mean a mass or swelling. The drugs continue.'}},
   {h: 'Where the needle goes', v: {lab: 'cordem/spine/normal', s: 7, show: 0, cap: 'Real MRI of the lumbar spine from the side, T2: fluid is bright. The grey cord ends high up, near the top of the picture. Below it there are only thin roots in fluid. Press "Show the finding" for the bones and discs.'}, p: `The cord ends at about **L1 to L2**. Below it hang the roots of the **cauda equina**, loose in the fluid. They move away from the needle. So the needle goes in at **L3/4 or L4/5**.

**Find it:** the line between the tops of the two iliac crests crosses the spine at about **L4**. The space above is L3/4, the space below is L4/5.

**What the needle passes:**

1. Skin and fat
2. Supraspinous and interspinous ligaments
3. **Ligamentum flavum** (often a small "pop")
4. Epidural space
5. Dura and arachnoid (a second "pop")
6. **Subarachnoid space: CSF**

The pia is on the cord and roots. The needle does not pass it.

In newborns the cord ends lower, near L3, so use L4/5.`, b: ['The **cord ends at L1 to L2**. Look: then only roots in fluid.', 'The roots float: [[move one slice::lab.html#cordem/spine/normal/8/0/0]].', 'Iliac crests: **L4**. Go in at **L3/4 or L4/5**.', 'Last layer before CSF: **dura with arachnoid**.'], see: [['Bones and discs drawn', 'lab.html#cordem/spine/normal/7/0/1'], ['Next slice: the roots', 'lab.html#cordem/spine/normal/8/0/0'], ['Layers round the brain', 'fig:os-men~Drawing: dura, arachnoid, pia. The CSF is between arachnoid and pia.'], ['The way of the CSF', 'fig:os-csf~Drawing: from the ventricles, round the brain and cord, to the sinuses.']], q: {q: 'Why is L3/4 safe in an adult?', o: ['The cord ends above it', 'It has no dura', 'It has no roots', 'The bone is thinner'], a: 'The cord ends above it', w: 'The cord ends at L1 to L2. At L3/4 there are roots, but they float away from the needle.'}},
   {h: 'The steps', v: {f: 'in-lp', cap: 'A lumbar puncture. The skin is brown from iodine. The needle is in the midline, and CSF drips into a small tube.'}, p: `1. **Explain and ask for consent.** Check discs, platelets, drugs.
2. Take **blood glucose** now. Without it you cannot read the CSF glucose.
3. **Position:** on the **side**, back at the edge of the bed, knees to the chest. Shoulders and hips stand straight above each other. The pressure can only be read lying down.
4. Mark L3/4 or L4/5. **Wash** and let it dry. Sterile gloves and drape, mask. Numb the skin and the deeper track.
5. Needle in the **midline**, a little towards the head, aimed at the **navel**. A cutting needle: bevel to the **side of the patient**, so it faces up when he lies on his side.
6. Go on in steps of 2 to 3 mm. Take the **stylet** out and look for CSF. Bone? Pull back to the skin and aim a little higher.
7. CSF comes: connect the **manometer**. Legs relaxed, slow breathing. Read the **opening pressure**.
8. Let it **drip** into numbered tubes. Never suck with a syringe.
9. **Stylet back in**, then needle out. Plaster.

| Tube | Test |
| 1 | Cells |
| 2 | Protein, glucose |
| 3 | Gram stain, culture, PCR |
| 4 | Cells again; keep the rest |

About 1 to 2 mL in each. For TB send at least 6 mL. Laboratories differ in the order.`, b: ['Clean skin, **midline**, CSF drips by itself.', 'On the side, knees to the chest. **Blood glucose** first.', 'Aim at the **navel**. Small steps. Stylet out: look.', 'Measure the **opening pressure** every time.', 'Four tubes. **Stylet back** before the needle comes out.'], see: [['Needle and first drops', 'fig:in-lp~The needle is in the midline and CSF drips into a tube.'], ['The level on MRI', 'lab.html#cordem/spine/normal/7/0/1'], ['Yellow CSF that clotted', 'fig:in-froin~Yellow CSF that clotted by itself: extremely high protein.']], q: {q: 'You need the opening pressure. How must the patient be?', o: ['Lying on the side', 'Sitting, bent forward', 'Standing', 'Lying on the face'], a: 'Lying on the side', w: 'When he sits, the column of fluid above the needle makes the number too high.'}},
   {h: 'Read the CSF, always in the same order', v: {f: 'in-csf-normal', cap: 'Normal CSF is clear like water. Clear fluid can still hold hundreds of cells, so wait for the count.'}, p: `| Step | Normal adult |
| Pressure | Up to 20 cm of water. Over 25 is clearly high |
| Look | Clear, no colour |
| White cells | Up to 5, **no neutrophils** |
| Protein | 15 to 45 mg/dL (0.15 to 0.45 g/L) |
| Glucose | 40 to 70 mg/dL, and about **two thirds of the blood** |

| | Cells | Glucose | Protein |
| [[Bacterial::lab.html#infect/csf/b1]] | Over 1,000, **neutrophils** | **Low** | High |
| [[Viral::lab.html#infect/csf/v1]] | Under 1,000, lymphocytes | **Normal** | Normal or a little high |
| [[TB::lab.html#infect/csf/t1]] | Lymphocytes, mixed | **Low** | **Very high** |
| [[Fungus::lab.html#infect/csf/f1]] | Lymphocytes, few in HIV | Low | High |
| [[Guillain-Barré::lab.html#infect/csf/g1]] | **Normal** | Normal | **High** |
| MS | Few | Normal | **IgG bands** |

Two questions are enough: **which cells? Is the glucose low?**

Tissue that fits: granulomas with Langhans giant cells mean TB. Round yeasts with a clear halo mean [[Cryptococcus::fig:in-indiaink~India ink: yeast cells with a clear halo, the capsule.]].

! Traps: early viral meningitis can show neutrophils. Antibiotics before the puncture empty the culture, but cells and glucose stay abnormal.`, b: ['Clear does not mean normal. **Count the cells.**', 'Neutrophils, low glucose: [[bacterial::lab.html#infect/csf/b1]].', 'Lymphocytes, normal glucose: [[viral::lab.html#infect/csf/v1]]. It heals without antibiotics.', 'Lymphocytes, **low** glucose, high protein: [[TB::lab.html#infect/csf/t1]].', 'Protein high, cells normal: [[Guillain-Barré::lab.html#infect/csf/g1]].'], see: [['Report 1: bacterial', 'lab.html#infect/csf/b1'], ['Report 2: viral', 'lab.html#infect/csf/v1'], ['Report 3: TB', 'lab.html#infect/csf/t1'], ['Report 4: Guillain-Barré', 'lab.html#infect/csf/g1'], ['Cryptococcus, India ink', 'fig:in-indiaink~India ink: yeast cells with a clear halo, the capsule.']], q: {q: 'CSF: 180 cells, 90% lymphocytes, glucose 65 mg/dL, protein a little high. The student is alert. What will happen?', o: ['It heals without antibiotics', 'It is fatal without antibiotics', 'It comes back with new plaques', 'It gets worse over months'], a: 'It heals without antibiotics', w: 'Lymphocytes and a normal glucose in an alert patient: viral meningitis.'}},
   {h: 'Blood in the tube', v: {f: 'in-csf-xantho', cap: 'Left: yellow CSF, xanthochromia. The blood was there for hours. Right: normal.'}, p: `| | The needle did it | Subarachnoid haemorrhage |
| Tubes 1 to 4 | **Clears** | The same in all |
| After spinning | **Colourless** | **Yellow** |
| Pressure | Normal | Often high |

The colour counts more than the clearing. Red cells need **hours** to break down and turn the fluid yellow. So puncture **12 hours or more** after the headache began. A normal CT in the first 6 hours, read by an expert, can make the puncture unnecessary.

**White cells in a bloody tap:** take off about **1 white for every 1,000 red cells**.

Example: 9,000 red and 12 white. 9 came with the blood, 3 are left: normal. With 14,000 red and 200 white, 186 are left: meningitis.

It is only a guide. If the patient is ill, treat him.`, b: ['**Yellow after spinning:** the blood was there before the needle.', 'Needle: it **clears** from tube 1 to 4, and is colourless.', 'Thunderclap headache, but no [[blood on CT::fig:sah~CT: blood in front of the brainstem (A) and in the ventricles (B).]]: puncture after **12 hours**.', 'Take off **1 white for 1,000 red**.'], see: [['Haemorrhage: read the CSF', 'lab.html#infect/csf/s1'], ['Traumatic tap: read the CSF', 'lab.html#infect/csf/x1'], ['What CT shows', 'fig:sah~CT: blood in front of the brainstem (A) and in the ventricles (B).']], q: {q: 'Tube 1 is red, tube 4 is nearly clear. After spinning the fluid has no colour. What happened?', o: ['The needle hit a vein', 'An aneurysm burst yesterday', 'The protein is very high', 'Bacteria broke the cells'], a: 'The needle hit a vein', w: 'It clears and is colourless. In a haemorrhage it stays the same and turns yellow.'}},
   {h: 'Pressure, and the headache afterwards', v: {f: 'ha-sihdura', cap: 'MRI after contrast in low CSF pressure: a smooth bright line of dura round the whole brain (arrow).'}, p: `**Too high.** A young woman with obesity, swollen discs, normal MRI **and** open veins, and a pressure over 25 cm: **idiopathic intracranial hypertension**. The danger is loss of the **outer visual field**. In [[cryptococcal meningitis::lab.html#infect/csf/f1]] repeated punctures treat the pressure.

**Too low: headache after the puncture.** In about one patient in ten, within 5 days. It is **worse on standing and better lying flat**. CSF leaks through the hole.

| Lowers the risk | Does not |
| **Pencil-point needle** (atraumatic) | **Bed rest** afterwards |
| Thin needle, bevel turned right | Taking less CSF |
| Stylet back in before you pull out | |

**Treat:** painkillers, fluids, caffeine. Severe or lasting: **epidural blood patch**.

! **Call for help the same day:** weak legs, numb saddle, no urine or strong back pain (a bleed on the roots: urgent MRI), fever, drowsiness, or a headache that no longer depends on standing.`, b: ['**Low pressure:** the dura lights up, the patient must lie down.', 'Headache on standing after a puncture: painkillers, then **blood patch**.', 'A **pencil-point needle** prevents it. Bed rest does not.', 'Over 25 cm with [[swollen discs::fig:ha-papil~Papilloedema in both eyes.]]: save the **visual field**.', 'Weak legs or no urine afterwards: **urgent MRI**.'], see: [['Sagging brain', 'fig:ha-sih~Low pressure: full pituitary (orange), tight space before the brainstem (blue), swollen veins (green).'], ['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.'], ['Case: whooshing in the ears', 'lab.html#headache/cases/acne']], q: {q: 'Two days after a puncture a student has a headache only when he stands. No fever. What is the first step?', o: ['Painkillers, fluids, caffeine', 'A second puncture', 'MRI of the whole spine', 'Acetazolamide'], a: 'Painkillers, fluids, caffeine', w: 'Low pressure after the puncture. If it stays severe: epidural blood patch.'}},
   {h: 'What the exams ask', v: {lab: 'cordem/spine/normal', s: 7, show: 1, cap: 'Bones and discs drawn. Count up from the lowest vertebra, L5. The needle goes between L3 and L4, or L4 and L5, below the end of the cord.'}, p: `| The story says | The answer is |
| Fever, stiff neck, no focal sign, which test | Lumbar puncture |
| Between which vertebrae | L3 and L4 (or L4 and L5) |
| Platelets 34,000 | Do not puncture |
| Seizure or papilloedema | Antibiotics, CT, then puncture |
| Turbid, neutrophils, glucose 20 | Bacterial meningitis |
| Lymphocytes, normal glucose, alert | Viral, heals by itself |
| The same, confused, seizure | HSV encephalitis: aciclovir |
| Mononuclear cells, low glucose, high protein | TB |
| Best test to separate bacterial from viral | Glucose and the kind of cell |
| IgG high, mononuclear cells, blurred vision | MS |
| Pressure 38, swollen discs, normal scan | IIH: peripheral field loss |
| Weeks after bacterial meningitis, wide ventricles | Hydrocephalus from scars |

Commonest trap: a normal-looking CSF glucose. **Compare it with the blood**: 55 mg/dL is low when the blood has 270.`, see: [['Yellow CSF', 'fig:in-csf-xantho~Left: yellow (xanthochromia). Right: normal.'], ['CSF trainer: start', 'lab.html#infect/csf/b1'], ['Meningitis history', 'osce.html#history/fev/bm'], ['Name the tube: quiz', 'lab.html#infect/pics/test']], b: ['**L3/4.** Platelets under 50,000: no.', 'Papilloedema or seizure: **antibiotics, CT, puncture**.', 'Neutrophils and low glucose: **bacterial**. Lymphocytes and low: **TB**.', 'Yellow: [[old blood::fig:in-csf-xantho~Left: yellow (xanthochromia). Right: normal.]].']}],
  k: ['Look at the discs and the platelets before the needle.', 'CT first only with a focal sign, seizure, papilloedema, drowsiness or weak immunity.', 'L3/4 or L4/5, on the side, pressure every time.', 'Which cells, and is the glucose low compared with the blood?', 'Yellow after spinning means old blood.'],
  x: [{q: 'A woman of 39 has had headache, sweats and confusion for five weeks. A biopsy of the meninges shows granulomas. Which CSF fits?', o: ['Lymphocytes, low glucose, high protein', 'Neutrophils, no glucose, high protein', 'Lymphocytes, normal glucose, normal protein', 'No cells, normal glucose, high protein'], a: 'Lymphocytes, low glucose, high protein', w: 'TB meningitis. No cells with a high protein would be Guillain-Barré syndrome.'}, {q: 'A man of 28 has fever, headache and a stiff neck. He is alert and has no focal sign. Discs and platelets are normal. What now?', o: ['Lumbar puncture', 'CT of the brain', 'MRI of the spine', 'EEG'], a: 'Lumbar puncture', w: 'He has no reason for a scan first. Take cultures, puncture, and give antibiotics within the hour.'}, {q: 'Thunderclap headache 20 hours ago, normal CT. CSF is pink, and yellow after spinning. What does it mean?', o: ['Subarachnoid haemorrhage', 'Blood from the needle', 'Viral meningitis', 'Normal CSF'], a: 'Subarachnoid haemorrhage', w: 'The yellow colour needs hours. The next step is a picture of the arteries.'}],
  r: [['How to do a lumbar puncture. MSD Manual, professional version', 'https://www.msdmanuals.com/professional/neurologic-disorders/how-to-do-lumbar-puncture/how-to-do-lumbar-puncture'], ['Bleeding risk and lumbar puncture. Association of British Neurologists 2026', 'https://cdn.ymaws.com/www.theabn.org/resource/collection/555C7771-1AAB-41AE-AE28-211E01D3F838/26-10-ABN-LP-guidance-CORRECTION-OCT26.pdf'], ['Headache after dural puncture: guideline. Reg Anesth Pain Med 2024', 'https://doi.org/10.1136/rapm-2023-104817'], ['UK guideline on acute meningitis in adults. J Infect 2016', 'https://doi.org/10.1016/j.jinf.2016.01.007']]}]},
{n: 'Neurosurgery', d: 'Three college lectures, then brain tumours and bleeding vessels from the exam blueprint.', l: [
 {t: 'Paediatric neurosurgery', m: 19, g: ['Recognise hydrocephalus and a blocked or infected shunt', 'Name spina bifida, Chiari and the early closed sutures from the picture', 'Act on birth injury, inflicted injury and a posterior fossa tumour'], full: [['The child, lecture 5', 'course.html#sleep/5'], ['The child, lecture 4', 'course.html#sleep/4'], ['Brain tumours in children', 'course.html#tumour/5']],
  s: [
   {h: 'Water, pressure and the young skull', v: {g: 'vent', cap: 'The ventricles in 3D. Turn them: two side ventricles, the third, the thin aqueduct, the fourth.'}, p: `The **choroid plexus** makes about 70% of the CSF. This is **active**: a pump moves sodium, water follows. CSF runs from the side ventricles to the [[third ventricle::anat.html#body/vent/vt:Third Ventricle]], through the narrow [[aqueduct::anat.html#stem/6/Aq~Aq]] to the [[fourth::anat.html#body/vent/vt:Fourth Ventricle]], then out over the brain. Arachnoid granulations pass it into the venous sinuses. This is **passive** and depends on pressure.

**Monro-Kellie:** brain, blood and CSF share a fixed volume. If one grows, another must leave, or the pressure rises.

Normal ICP in mmHg: adult and older child under 10 to 15, young child 3 to 8, infant 1.5 to 6.

**CPP = mean arterial pressure minus ICP** (one slide prints it the wrong way round). Mean pressure: one third systolic plus two thirds diastolic. 105/60 gives 75, and with an ICP of 25 the CPP is 50.`, b: ['CSF: side ventricles, third, [[aqueduct::anat.html#stem/6/Aq~Aq]], [[fourth::anat.html#body/vent/vt:Fourth Ventricle]], then over the brain.', 'Made by **active** work, absorbed **passively** into the veins.', 'Closed skull: brain, blood and CSF share a **fixed volume**.', '**CPP = mean arterial pressure minus ICP.** A baby has a lower normal ICP.'], see: [['Third ventricle in 3D', 'anat.html#body/vent/vt:Third Ventricle'], ['The narrow aqueduct', 'anat.html#stem/6/Aq~Aq'], ['Fourth ventricle in 3D', 'anat.html#body/vent/vt:Fourth Ventricle'], ['ICP and CPP, recorded', 'lab.html#trauma/icp/cpp']]},
   {h: 'Hydrocephalus: find it', v: {f: 'sl-mmc-hydro', cap: 'Three views of one baby with a large open spine defect. Fluid fills most of the head and only a thin rim of brain is left.'}, p: `| Type | Block | Typical causes |
| **Obstructive** | Inside the ventricles | [[Aqueduct stenosis::fig:sl-aqueduct~Narrow aqueduct (arrows).]], [[tumour::fig:sl-medullo~Medulloblastoma.]] |
| **Communicating** | Outside | After meningitis or bleeding |

**Aqueduct stenosis** is the most common cause from birth. Rare: a choroid plexus papilloma makes too much CSF.

Read the scan: side and third ventricles wide, **fourth small**: the aqueduct. **All four wide**: communicating. Look also for a [[rim round the ventricles::fig:vt-cbl-hydro~Bright rim (arrows).]], where fluid is pressed into the brain: dark on CT, bright on FLAIR.

**In a baby the head grows**, because the sutures are open:

- circumference crosses lines on the chart, or grows over 1.25 cm a week
- bulging fontanelle, full scalp veins, eyes looking down (**sunset eyes**)
- irritable, sleepy, poor feeding, vomiting

**In an older child:** headache, vomiting, [[swollen discs::fig:ha-papil~Papilloedema in both eyes.]], a sixth nerve palsy.

| Test | Use |
| **Ultrasound** | First, while the fontanelle is open |
| **CT** | Diagnosis, emergency |
| **MRI** | Anatomy and planning, no radiation |`, b: ['Baby: fast growing head, bulging fontanelle, **sunset eyes**.', '[[Aqueduct stenosis::fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.]]: most common from birth. Fourth ventricle **small**.', 'After meningitis or bleeding: all four wide, **communicating**.', '**Ultrasound** to screen, **CT** to diagnose, **MRI** to plan.'], see: [['Huge ventricles in a baby', 'fig:sl-mmc-hydro~Three views of one baby with a large open spine defect. Fluid fills most of the head and only a thin rim of brain is left.'], ['Narrow aqueduct on MRI', 'fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.'], ['Tumour that blocks', 'fig:sl-medullo~Boy of 5, MRI from the side: a solid mass fills the fourth ventricle behind the brainstem.'], ['Fluid pressed into the brain', 'fig:vt-cbl-hydro~FLAIR MRI of an adult of 30 with wide side ventricles. The bright rim (arrows) is fluid pressed into the brain.'], ['Swollen discs', 'fig:ha-papil~Papilloedema in both eyes.'], ['Look at the discs', 'osce.html#signs/disc']], q: {q: 'A boy of 14 months had meningitis two months ago. His head grows fast, and all four ventricles are wide. What is the mechanism?', o: ['CSF is absorbed too slowly', 'The aqueduct is blocked', 'A tumour fills the fourth ventricle', 'The choroid plexus makes too much'], a: 'CSF is absorbed too slowly', w: 'All four are wide, so nothing is blocked inside. Infection has scarred the places of absorption.'}},
   {h: 'Hydrocephalus: drain it, and know the shunt', v: {f: 'sl-aqueduct', cap: 'Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.'}, p: `| For some time | For good |
| External ventricular drain | **Ventriculoperitoneal (VP) shunt**: a tube with a valve to the belly |
| Ommaya reservoir under the scalp, tapped with a needle (small preterm baby) | **Endoscopic third ventriculostomy (ETV)**: a hole in the floor of the third ventricle |
| Lumbar puncture, **if communicating** | |

**ETV** leaves no tube. Best for a blocked aqueduct in a child over one year. In small infants it fails more often.

**When a shunt goes wrong**

| | Blocked | Infected |
| Signs | Headache, vomiting, sleepy | The same **plus fever**, red skin, belly pain |
| When | At any age | Mostly in the first 6 months |
| Do | Scan now, revise | Sample CSF, antibiotics, take the shunt out, new one later |

About **1 in 10** becomes infected, usually with skin staphylococci. In children 30 to 40% fail within a year. Too much drainage: subdural.

! A child with a shunt who is drowsy or vomits: call neurosurgery and scan **now**. Slow pulse with high blood pressure means herniation.`, b: ['For some days: external drain or Ommaya. For good: **VP shunt** or **ETV**.', '[[Blocked aqueduct::fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.]], older child: **ETV, no tube left inside**.', 'Shunt and **fever**: infection, about 1 in 10, first 6 months.', '[[Shunt, vomiting, sleepy::lab.html#sleep/cases/shunt]], no fever: **blocked. Scan now.**'], see: [['Blocked aqueduct', 'fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.'], ['Floor of the third ventricle', 'anat.html#body/vent/vt:Third Ventricle'], ['A child with a shunt: case', 'lab.html#sleep/cases/shunt']], q: {q: 'A girl of 6 has morning vomiting. MRI: narrow aqueduct, wide ventricles above it. The parents want no tube. What fits?', o: ['Endoscopic third ventriculostomy', 'Repeated lumbar punctures every week', 'Ommaya reservoir under the scalp', 'External ventricular drain at home'], a: 'Endoscopic third ventriculostomy', w: 'The hole lets CSF bypass the block. The others are for some days only, and a lumbar puncture below a block is dangerous.'}},
   {h: 'When the tube does not close: spina bifida and Chiari', v: {f: 'sl-mmc', cap: 'Myelomeningocele before repair, from behind (A) and from the side (B). Raw tissue lies open on the back.'}, p: `The neural tube closes in the **fourth week**: front end near day 24, lower end near day 26. Folic acid must start **before** pregnancy.

| Name | In the sac | Legs, bladder |
| **Occulta** | No sac. Skin sign, missing spinous process | Mostly normal |
| **Meningocele** | Meninges and CSF, skin over it | Normal |
| **Myelomeningocele** | **Neural tissue** too, often open | Weak legs, bladder and bowel trouble |

**Skin signs:** [[hair::fig:sl-hairpatch~Midline patch of hair.]], fatty lump, red mark, skin tag, deep dimple. Below may be a [[tethered cord::fig:sl-lipomyelo~Low cord in fat (arrow).]]: later weak legs, foot deformity, new wetting.

**Open sac:** sterile moist cover, face down, no latex, repair in the first days. Then watch for [[hydrocephalus::fig:sl-mmc-hydro~Huge ventricles.]].

**Encephalocele:** brain in a sac through the skull, mostly at the back. Only meninges and CSF: cranial meningocele.

| | Chiari I | Chiari II |
| Hangs down | [[Tonsils::fig:sl-chiari1~Yellow line: skull opening.]] | [[Cerebellum and brainstem::fig:sl-chiari2~Chiari II.]] |
| Comes with | Headache on coughing, [[syrinx::fig:sc-syrinx-sag~Long cavity in the cord.]] | Myelomeningocele, hydrocephalus |

Do an MRI of brain and spine. Treat wide ventricles first, then decompress if there are symptoms.`, b: ['[[Neural tissue in the sac::fig:sl-mmc~Myelomeningocele before repair, from behind (A) and from the side (B). Raw tissue lies open on the back.]]: **myelomeningocele**. Weak legs, bladder.', 'Skin over it and normal legs: **meningocele**.', '[[Hair in the midline::fig:sl-hairpatch~A dark patch of hair above a healed midline sac. This patient had a split and tethered cord.]]: occulta, think of a tethered cord.', '[[Chiari II::fig:sl-chiari2~A: the sac low on the back (arrow). B: small posterior fossa, with cerebellum below the skull opening (white arrow).]] comes with myelomeningocele and hydrocephalus.'], see: [['Myelomeningocele', 'fig:sl-mmc~Myelomeningocele before repair, from behind (A) and from the side (B). Raw tissue lies open on the back.'], ['Hairy patch', 'fig:sl-hairpatch~A dark patch of hair above a healed midline sac. This patient had a split and tethered cord.'], ['Tethered cord on MRI', 'fig:sl-lipomyelo~The cord ends low, in fat, at a gap in the sacrum (blue arrow).'], ['Chiari I', 'fig:sl-chiari1~Boy of 10. a: the yellow line marks the skull opening, and the cerebellar tonsils reach below it. b: the ventricles are wide.'], ['Chiari II', 'fig:sl-chiari2~A: the sac low on the back (arrow). B: small posterior fossa, with cerebellum below the skull opening (white arrow).']], q: {q: 'A newborn has a soft sac over the sacrum, covered by skin. Light shines through it. Both legs kick. What is in the sac?', o: ['Meninges and CSF', 'Cord and nerve roots', 'Fat and hair', 'Bowel and peritoneum'], a: 'Meninges and CSF', w: 'Skin over it, normal legs and no neural plate: meningocele.'}},
   {h: 'Head shape: which suture closed?', v: {f: 'tb-infant-fx', cap: 'Use this 3D skull of a boy of 10 months to find the sutures: wavy lines between the bones. The arrowheads mark fractures, not sutures.'}, p: `Sutures let the head mould at birth and grow. **Anterior fontanelle:** diamond, closed by 2.5 years in your slides, most by 2. **Posterior:** triangle, closed by 2 to 3 months.

**Craniosynostosis** is a suture that closes too early. **Virchow's law:** the skull cannot grow across the closed suture, so it grows along it.

| Suture | Shape from above | Remember |
| **Sagittal** | Long and narrow, a boat | **Most common**, 80% boys |
| **Metopic** | Triangle, ridge on the forehead | Trigonocephaly |
| **One coronal** | One flat forehead | High orbit (**harlequin eye**), risk of **amblyopia** |
| **Both coronal** | Short and broad | Crouzon; Apert, with joined fingers |

**Surgery** usually at 3 to 6 months, mostly for the shape. With several closed sutures the pressure can rise: check the discs.

**Positional flat head** comes from a favourite sleeping side. It is not synostosis.

| | Positional | Lambdoid synostosis |
| Ear on the flat side | Pushed **forward** | Pulled **back** and down |
| Treatment | Turn the head, tummy time awake, sometimes a helmet | Surgery |

Still sleep on the back. Pictures are in the questions below.`, b: ['Skull grows **along** the closed suture, not across it: **Virchow**.', 'Boat: **sagittal**, the most common. Triangle: **metopic**.', 'One flat forehead with a high orbit: **coronal**. Protect the vision.', 'Flat at the back, ear **forward**: positional. Ear **back**: lambdoid.'], see: [['Real sutures on 3D CT', 'fig:tb-infant-fx~3D skull of a boy of 10 months. The wavy lines are sutures. Arrowheads: fractures.'], ['Suture or fracture? Adult', 'fig:tb-linear-fx~Adult skull from the front: a straight fracture line in the frontal bone below the wavy sutures.']], q: {q: 'A boy of 3 months has a long, narrow head with a ridge in the midline on top. Which suture closed early?', o: ['Sagittal', 'Metopic', 'Coronal', 'Lambdoid'], a: 'Sagittal', w: 'The skull cannot widen, so it grows from front to back. This is the most common type.'}},
   {h: 'Injury: at birth, by accident, by a person', v: {f: 'tb-pingpong', cap: 'A dent in the right parietal bone: star on the 3D CT (a), arrow on the bone window (b).'}, p: `**Ping-pong fracture:** a [[dent without a break::fig:tb-pingpong~Dent (star, arrow).]] in the soft skull of a newborn. Leave it alone **unless** there are bone pieces in the brain, a deficit, raised pressure, a CSF leak or no safe follow-up.

**[[Brachial plexus::img:img/pn_bplexus.svg~The brachial plexus from the roots C5 to T1 to the nerves of the arm.~After Gray's Anatomy (1918), Mattopaedia and others. Public domain]] at birth**

| | Erb | Klumpke |
| Roots | **C5, C6** (some C7) | **C8, T1** |
| Pull on | Head, shoulder stuck | Arm above the head |
| Lost | Deltoid, biceps | Hand muscles: claw |
| Arm | Hangs, turned in, elbow straight | Shoulder and elbow move |

Most recover, about 1 in 5 keeps a deficit. No elbow flexion by 3 to 6 months: consider nerve surgery.

! **Inflicted injury.** Think of it when the story does not fit, or changes, above all under 3 years. Shaken baby: **subdural, retinal bleeding, encephalopathy**. It may only feed badly or have a seizure.

Examine the whole body and the retina. CT, then MRI with diffusion, skeletal survey, and **skull X-rays even if the CT is normal**. Protect the child and call the child protection team. Saudi reporting line: 1919.`, b: ['[[Ping-pong dent::fig:tb-pingpong~A dent in the right parietal bone: star on the 3D CT (a), arrow on the bone window (b).]]: usually **leave it**.', '[[C5, C6::img:img/pn_bplexus.svg~The brachial plexus from the roots C5 to T1 to the nerves of the arm.~After Gray\'s Anatomy (1918), Mattopaedia and others. Public domain]]: Erb, shoulder and elbow. **C8, T1**: Klumpke, the hand.', 'Story does not fit [[the fractures::fig:tb-infant-fx~3D CT of a boy of 10 months from two sides. Arrowheads: several fractures. The story was a fall from a couch.]]? Think of **inflicted injury**.', 'Triad: **subdural, retinal bleeding, encephalopathy**. Survey, eyes, report.'], see: [['Ping-pong fracture', 'fig:tb-pingpong~A dent in the right parietal bone: star on the 3D CT (a), arrow on the bone window (b).'], ['Brachial plexus', 'img:img/pn_bplexus.svg~The brachial plexus from the roots C5 to T1 to the nerves of the arm.~After Gray\'s Anatomy (1918), Mattopaedia and others. Public domain'], ['Several fractures, small fall', 'fig:tb-infant-fx~3D CT of a boy of 10 months from two sides. Arrowheads: several fractures. The story was a fall from a couch.'], ['Inflicted injury: a case', 'lab.html#trauma/cases/c6'], ['GCS trainer', 'lab.html#trauma/gcs']], d: '**Coma score in a small child.** Eyes and movement as in adults. Voice: 5 smiles and follows, 4 cries but can be consoled, 3 consoled only sometimes, 2 cannot be consoled, 1 none. Example: eyes to voice 3, sometimes consolable 3, pulls away from pain 4, total **10**. Who needs a CT (PECARN) is in lecture 12. Signs of a skull base fracture always count.'},
   {h: 'Tumours and marked skin', v: {f: 'sl-medullo', cap: 'Boy of 5 with morning headache and falls. A solid mass fills the fourth ventricle behind the brainstem and blocks the CSF.'}, p: `Many lie in the **posterior fossa**: morning vomiting, unsteady walking, new squint, tilted head.

| | Medulloblastoma | Pilocytic astrocytoma |
| Place | [[Midline, fourth ventricle::fig:sl-medullo~Medulloblastoma.]] | [[Side of the cerebellum::fig:tu-pilo~Cerebellar cyst.]] |
| Look | Solid | **Cyst with nodule** |
| Grade | **4**, spreads in the CSF | **1**, removal often cures |

They are the most common malignant and the most common benign one.

| Brain oedema | Cause | Steroid |
| **Vasogenic**, white matter | Leaking barrier: tumour, abscess | Helps |
| **Cytotoxic**, grey and white | Pump failure: [[stroke::scan:rmca]], trauma | No |
| **Interstitial**, [[round the ventricles::fig:vt-cbl-hydro~Bright rim (arrows).]] | Hydrocephalus | No: drain |

**Neurofibromatosis type 1** (chromosome 17, dominant) needs **two** of: 6 or more [[café au lait spots::fig:sl-cal-lisch~Brown spot, Lisch nodules.]], freckles in armpit or groin, 2 neurofibromas or one plexiform, 2 Lisch nodules, [[optic glioma::fig:tu-nf1~Optic pathway glioma (arrows).]], typical bone change, a close relative with NF1.`, d: '**NF1 in detail.** Spots count when over 5 mm before puberty and over 15 mm after it. Your slides accept a parent, brother, sister or child with NF1. The criteria of 2021 count a parent only, and add the gene test and changes of the choroid. NF2 is another disease: schwannomas on both hearing nerves.', b: ['Vomiting in the morning and ataxia: scan the **posterior fossa**.', '[[Solid in the midline::fig:sl-medullo~Boy of 5, MRI from the side: a solid mass fills the fourth ventricle behind the brainstem.]]: **medulloblastoma**, grade 4.', '[[Cyst::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum, dark on T1 (A) and bright on T2 (B). This patient was 24.]] in the cerebellum, often with a bright nodule: **pilocytic astrocytoma**, grade 1.', 'Six [[brown spots::fig:sl-cal-lisch~Signs of NF1: a brown skin spot and Lisch nodules on the iris.]] and armpit freckles: **NF1**.'], see: [['Medulloblastoma', 'fig:sl-medullo~Boy of 5, MRI from the side: a solid mass fills the fourth ventricle behind the brainstem.'], ['Pilocytic astrocytoma', 'fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum, dark on T1 (A) and bright on T2 (B). This patient was 24.'], ['Spots and Lisch nodules', 'fig:sl-cal-lisch~Signs of NF1: a brown skin spot and Lisch nodules on the iris.'], ['Optic glioma in NF1', 'fig:tu-nf1~Optic pathway glioma (arrows) in a girl of three with NF1.'], ['Vomiting before school: case', 'lab.html#tumour/cases/c7']]},
   {h: 'What the exams ask', v: {f: 'sl-aqueduct', cap: 'Blocked aqueduct in four adults: narrow place (thin arrows) or web (thick arrows). In a child of 5 the same picture means ETV.'}, p: `| The story says | The answer is |
| Big head, sunset eyes | Hydrocephalus, ultrasound first |
| Triventricular, aqueduct stenosis, age 5 | ETV |
| VP shunt, fever, vomiting | Shunt infection |
| Preterm, device tapped through the scalp | Ommaya reservoir |
| Raw, leaking sac | Myelomeningocele |
| Sac, legs move | Meningocele |
| Hairy patch, child well | Missing spinous process |
| Boat-shaped head | Sagittal |
| Harlequin eye | Coronal; amblyopia |
| Flat occiput, ear forward | Positional |
| Subdural and retinal bleeding | Shaken baby |
| Claw hand after birth | C8, T1 |
| Cyst with nodule, cerebellum | Pilocytic astrocytoma |

Commonest trap: EVD, Ommaya and lumbar puncture are **temporary**. For "definitive" choose VP shunt or ETV.`, b: ['[[Blocked aqueduct::fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.]] in a child of 5: **ETV**.', '[[Shunt and sleepy::lab.html#sleep/cases/shunt]]: **blocked**. Shunt and fever: **infection**.', '[[Neural tissue::fig:sl-mmc~Myelomeningocele before repair, from behind (A) and from the side (B). Raw tissue lies open on the back.]] decides between meningocele and myelomeningocele.', 'Temporary is not definitive: **VP shunt or ETV**.'], see: [['Blocked aqueduct', 'fig:sl-aqueduct~Side view MRI of four adults with a narrow aqueduct. Thin arrows: narrow place. Thick arrows: a web. The ventricles above are wide.'], ['Myelomeningocele', 'fig:sl-mmc~Myelomeningocele before repair, from behind (A) and from the side (B). Raw tissue lies open on the back.'], ['Ventricles in 3D', 'anat.html#body/vent/vt:Third Ventricle'], ['A child with a shunt: case', 'lab.html#sleep/cases/shunt']]}],
  k: ['A baby with high pressure has a growing head, not a headache.', 'Ultrasound screens, CT diagnoses, MRI plans.', 'Shunt and fever: infection. Shunt and sleepy: blocked until the scan says no.', 'Neural tissue in the sac means myelomeningocele. Look at the head next.', 'A story that does not fit the injury: protect the child and report.'],
  x: [{q: 'A baby of 5 months has a VP shunt put in two months ago. Now low fever, poor feeding, vomiting. What do you suspect first?', o: ['Shunt infection', 'Viral gastroenteritis', 'Teething', 'Craniosynostosis'], a: 'Shunt infection', w: 'Most infections come in the first months after surgery. Call neurosurgery, scan and sample the CSF.'}, {q: 'A baby has a flat back of the head on the right. The right ear lies further forward than the left. No ridge. What do you advise?', o: ['Change the head position, tummy time awake', 'Open surgery before the age of 6 months', 'A CT to plan the removal of the suture', 'Let him sleep on his face every night'], a: 'Change the head position, tummy time awake', w: 'Ear forward means positional. In lambdoid synostosis the ear lies back and low. Sleeping on the face raises the risk of sudden infant death.'}, {q: 'A newborn of 4.4 kg had a stuck shoulder. The right arm hangs, turned in, with a straight elbow. Which roots?', o: ['C5 and C6', 'C8 and T1', 'T1 and T2', 'C3 and C4'], a: 'C5 and C6', w: 'Erb palsy: deltoid and biceps are lost. Klumpke takes the hand.'}],
  r: [['Kahle et al. Hydrocephalus in children. Lancet 2016', 'https://doi.org/10.1016/s0140-6736(15)60694-8'], ['CSF shunt failure: a review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5915307/'], ['Nationwide Children\'s. Plagiocephaly and craniosynostosis', 'https://www.nationwidechildrens.org/-/media/nch/conditions/documents/10921-neurosurgery-plagiocephalycraniosynostosis-practice-tool.pdf'], ['Brachial plexus birth palsy: natural history and management. 2016', 'https://doi.org/10.1007/s12178-016-9374-3'], ['Legius et al. Revised diagnostic criteria for NF1. Genet Med 2021', 'https://doi.org/10.1038/s41436-021-01170-5']]},
 {t: 'The spine', m: 20, g: ['Find the red flags in back and neck pain', 'Name the root, the disc level and cauda equina syndrome from the signs', 'Assess and protect a patient with an injured spine'], full: [['Spinal cord emergencies', 'course.html#cordem'], ['Roots: neck and back', 'course.html#periph/2'], ['Back station', 'osce.html#exam/back']],
  s: [
   {h: 'Back pain: is it dangerous?', v: {lab: 'cordem/spine/normal', s: 7, show: 1, cap: 'Real lumbar MRI, close to normal. The cord ends high up. Below it only roots lie in the bright fluid.'}, p: `Vertebrae: 7 cervical, 12 thoracic, 5 lumbar, then sacrum and coccyx. The cord ends at [[L1 to L2::lab.html#cordem/spine/normal/7/0/1]]. Below are roots only.

The most common cause of back pain is a **muscle strain**. Take the pain history, then look for **red flags**.

| Red flag | Think of |
| Past cancer, weight loss, night pain | [[Metastasis::fig:sc-mscc-sag~Tumour in the canal (arrow).]] |
| Fever, HIV, injected drugs | [[Infection::fig:sc-abscess~Epidural abscess (arrow).]] |
| Long steroid use, strong trauma | Fracture |
| Urinary trouble, **saddle numbness**, lax anus | [[Cauda equina::fig:sc-ces-sag~Large L4/5 disc (arrow).]] |
| Growing weakness, unsteady walking | Cord or roots |
| New pain under 20 or over 55 | Tumour, infection, fracture |

**Examine:** the line of the back, each spinous process, movement, [[straight leg raise::osce.html#signs/slr]], then power, reflexes and skin root by root.

**No red flag and a normal examination: no scan.** Stay active, NSAID, physiotherapy. Bed rest slows recovery.

Neck pain, no numbness, X-ray shows only a straight neck: **muscle spasm**. Your slides give paracetamol with chlorzoxazone.`, b: ['Most back pain is a **muscle strain**. Stay active, no scan.', '[[Cancer::fig:sc-mscc-sag~T2 side view: tumour in T6, T7 and T8 grows into the canal (red arrow). The bright fluid is gone there.]], weight loss, steroids, fever: **look for more**.', 'Saddle numbness or urinary trouble: [[cauda equina::fig:sc-ces-sag~T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.]], today.', 'The cord ends at [[L1 to L2::lab.html#cordem/spine/normal/7/0/1]]. Below are only roots.'], see: [['Normal lumbar MRI', 'lab.html#cordem/spine/normal/7/0/1'], ['Look at the back', 'osce.html#exam/back/look'], ['Press and move the spine', 'osce.html#exam/back/feel'], ['Straight leg raise', 'osce.html#signs/slr']], q: {q: 'A secretary of 44 has had low back pain with some leg pain for a week. Examination and bladder are normal. What do you advise?', o: ['Stay active and adapt her work', 'Strict bed rest for two weeks', 'An MRI of the spine this week', 'A lumbar X-ray in two views'], a: 'Stay active and adapt her work', w: 'No red flag and no deficit: no imaging. Most discs settle in 6 to 12 weeks.'}},
   {h: 'The disc and its root', v: {lab: 'cordem/spine/disc', s: 7, show: 1, cap: 'Real T2 scan. Yellow: the herniated disc at L4/5. Blue: the canal. Scroll to see how wide it is.'}, p: `A disc has a soft centre (**nucleus pulposus**) and a strong ring (**annulus fibrosus**). When the ring tears, the centre comes out. Pain shoots down the limb, with a numb strip, one weak movement and one lost reflex.

| Root, disc | Weak | Lost reflex; numb skin |
| C6, disc C5/6 | Elbow bends, wrist up | Brachioradialis; thumb |
| **C7**, disc C6/7 | Elbow straightens | Triceps; middle finger |
| C8, disc C7/T1 | Fingers bend | None; little finger |
| L4, disc L3/4 | Knee straightens | Knee; inner shin |
| **L5**, disc L4/5 | **Big toe up**, foot up | None; top of foot |
| **S1**, disc L5/S1 | Tiptoe | Ankle; little toe, sole |

In the low back a disc usually hits the root **leaving below**: L4/5 takes L5.

**Drugs:** NSAID for the pain, a muscle relaxant for spasm, gabapentin or pregabalin for burning nerve pain. Guidelines today (NICE) advise **against** gabapentin and pregabalin in sciatica, because trials showed no benefit. Your slides and the exam still give them.

**Discectomy** for cauda equina, growing weakness, or strong leg pain after 6 to 12 weeks with a matching MRI.`, b: ['The ring tears, [[the centre comes out::lab.html#cordem/spine/disc/7/0/1]] and hits a root.', 'Cannot lift the **big toe**: [[L5::periph.html#atlas/L5]], disc L4/5.', 'Lost **ankle jerk**, no tiptoe: [[S1::periph.html#atlas/S1]], disc L5/S1.', 'Weak elbow extension, numb **middle finger**: [[C7::periph.html#atlas/C7]], disc C6/7.'], see: [['Disc at L4/5: real MRI', 'lab.html#cordem/spine/disc/7/0/1'], ['L5: muscles and skin', 'periph.html#atlas/L5'], ['S1: muscles and skin', 'periph.html#atlas/S1'], ['C7: muscles and skin', 'periph.html#atlas/C7'], ['Spurling test', 'osce.html#signs/spurl'], ['Test the roots', 'osce.html#exam/back/root']], q: {q: 'A man has pain down the left leg, a lost ankle jerk and numb skin on the little toe. Which disc?', o: ['L5/S1', 'L4/5', 'L3/4', 'L2/3'], a: 'L5/S1', w: 'These are S1 signs. The disc above the root\'s exit is L5/S1.'}},
   {h: 'Narrow canal and slipped vertebra', v: {lab: 'cordem/spine/narrow', s: 8, show: 1, cap: 'Real T2 scan: the bright fluid is pinched at L4/5, and L4 has slipped on L5. Compare the wide canal higher up.'}, p: `**Lumbar canal stenosis.** With age the disc bulges, the facet joints grow and the **ligamentum flavum** behind thickens. Standing and walking squeeze the roots. Bending forwards opens the canal.

| | Spine | Artery |
| Pain on | Standing, walking | Walking only |
| Goes with | **Sitting or bending** | Just **standing still** |
| Cycling | Fine | Painful |
| Foot pulses | Normal | Weak |

First physiotherapy and painkillers. Then **laminectomy**: removal of the roof of the canal.

| Word | Meaning |
| **Spondylosis** | Worn discs with bony edges (osteophytes) on the bodies |
| **Spondylolysis** | Break in the **pars interarticularis** |
| **Spondylolisthesis** | One vertebra slides **forward** on the next. With a broken pars mostly **L5 on S1**, from wear mostly [[L4 on L5::lab.html#cordem/spine/narrow/8/0/1]] |

Decompression makes room. **Fusion** (screws and rods) stops movement and is for an unstable spine.`, b: ['[[The canal is pinched::lab.html#cordem/spine/narrow/8/0/1]] by disc, facets and **ligamentum flavum**.', 'Better when **sitting or bending**, cycling is fine: the spine.', 'Better on just **standing still**, weak pulses: the artery.', 'Broken pars: spondylo**lysis**. Slipped body: spondylo**listhesis**.'], see: [['Narrow canal: real MRI', 'lab.html#cordem/spine/narrow/8/0/1'], ['Wide canal to compare', 'lab.html#cordem/spine/normal/7/0/1']], q: {q: 'A man of 68 has aching thighs when he walks. It goes when he sits. He can cycle for an hour. Foot pulses are normal. What is it?', o: ['Lumbar canal stenosis', 'Blocked leg arteries', 'Disc prolapse at L5/S1', 'Hip fracture'], a: 'Lumbar canal stenosis', w: 'Sitting bends the spine and opens the canal. Arterial pain stops on standing still.'}},
   {h: 'Cauda equina syndrome', v: {f: 'sc-ces-sag', cap: 'T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.'}, p: `A large disc, tumour or abscess crushes the roots below L2. Ask **every** patient with back pain:

1. Passing urine: hard to start, or not felt?
2. Numb where you sit or wipe?
3. Weak in both legs?
4. Bowel control, sexual function?

| | Cauda equina | Conus medullaris |
| Start | Over days | Sudden |
| Sides | **Uneven** | Both the same |
| Leg pain | Strong | Little |
| Reflexes | **Lost** | Ankles may be brisk |
| Bladder | Later | Early |

Brisk reflexes and upgoing plantars are **not** cauda equina. They come from the cord.

Test the skin round the anus and the anal tone. Urine left after voiding: over 200 mL supports it, less does **not** exclude it.

! **Emergency MRI, then urgent decompression.** The English pathway asks for the MRI within 4 hours. Operate while the patient can still pass urine: the bladder has the best chance then.`, b: ['[[One large disc::fig:sc-ces-sag~T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.]] can crush all the roots.', 'Urine, **saddle**, both legs, bowel: ask every time.', 'Uneven, painful, no reflexes: cauda. Sudden, even, brisk ankles: [[conus::lab.html#cordem/level/l3]].', '[[MRI now::fig:sc-ces-gas~T2 side and axial view: disc material at L4/5 lies inside the sac and pushes the roots aside.]], **surgery urgently**. A small residual does not exclude it.'], see: [['Large disc at L4/5', 'fig:sc-ces-sag~T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.'], ['Another patient, two views', 'fig:sc-ces-gas~T2 side and axial view: disc material at L4/5 lies inside the sac and pushes the roots aside.'], ['Ask about the saddle', 'osce.html#exam/back/saddle'], ['Cauda equina history', 'osce.html#history/back/ces'], ['Puzzle: conus or cauda', 'lab.html#cordem/level/l3']], q: {q: 'Saddle numbness and urinary retention since this morning, both ankle jerks lost. What does this patient need?', o: ['MRI now and urgent decompression', 'Painkillers and review in one week', 'Nerve conduction studies this month', 'An epidural steroid injection today'], a: 'MRI now and urgent decompression', w: 'Every hour counts for the bladder. Conservative care is for discs without these signs.'}},
   {h: 'The cord is squeezed: wear, tumour, infection', v: {f: 'sc-mscc-sag', cap: 'T2 side view: tumour in T6, T7 and T8 grows into the canal (red arrow). The bright fluid is gone there.'}, p: `**Cervical spondylotic myelopathy.** The worn neck narrows the canal. Clumsy hands, stiff neck, unsteady walking, brisk reflexes, positive [[Hoffmann sign::osce.html#signs/hoff]]. MRI of the neck, then surgical decompression if moderate, severe or getting worse.

**Metastasis.** Back pain and past cancer (lung, breast, prostate, kidney), then weak legs. This is cord compression until excluded. **MRI of the whole spine within 24 hours**, dexamethasone, then surgery or radiotherapy. For a wider search for bone metastases the exam key is a **bone scan**.

**Infection.** Pain for weeks, fever or night sweats, high CRP. In our region think of **tuberculosis** and brucellosis.

| MRI | Tumour | Infection |
| Disc between | **Spared** | **Destroyed** |
| Vertebrae | Several, apart | Two neighbours with their end plates |

Tuberculosis may spare the disc at first. Take tissue before treatment. A weak patient often needs surgery as well as drugs.`, b: ['Past cancer and weak legs: [[metastasis::fig:sc-mscc-sag~T2 side view: tumour in T6, T7 and T8 grows into the canal (red arrow). The bright fluid is gone there.]]. Whole-spine MRI **within 24 hours**.', '**Disc destroyed**: infection. Disc spared: tumour.', 'Diabetes, drips, local pain, high CRP: [[epidural abscess::fig:sc-abscess~MRI: an abscess behind the sac over several levels (yellow arrow).]].', 'Clumsy hands, unsteady, [[Hoffmann::osce.html#signs/hoff]]: **neck cord**. MRI and a surgeon.'], see: [['Metastasis on the cord', 'fig:sc-mscc-sag~T2 side view: tumour in T6, T7 and T8 grows into the canal (red arrow). The bright fluid is gone there.'], ['Epidural abscess', 'fig:sc-abscess~MRI: an abscess behind the sac over several levels (yellow arrow).'], ['Disc on the neck cord', 'fig:sc-disc-c56~A disc at C5/6 (red circle) presses on the cord, side view and axial view.'], ['Hoffmann sign', 'osce.html#signs/hoff'], ['Metastasis: first hour', 'lab.html#cordem/cases/c1']]},
   {h: 'Injured spine: first hour, level, fracture', v: {f: 'sc-dislocation', cap: 'CT of the neck: the line along the back of the vertebrae breaks between C5 and C6. Keep this neck still from the first minute.'}, p: `**ATLS order:** airway with the neck held still, breathing, circulation, disability, exposure. Turn the patient in one line (log roll). A lesion at C5 or higher weakens the breathing. **CT** shows the bone. Any deficit: **MRI** too, even if the CT is normal.

**Find the level (ASIA).** Test touch and pinprick in 28 dermatomes on each side, and these key muscles, 0 to 5:

| Arm | Leg |
| C5 elbow bends | L2 hip bends |
| C6 wrist up | L3 knee straightens |
| C7 elbow straightens | L4 foot up |
| C8 fingers bend | L5 big toe up |
| T1 little finger out | S1 foot down |

Then the anus: feeling and squeeze. **A** nothing at S4 to S5 (complete). **B** feeling only. **C** weak movement, most key muscles under 3. **D** at least half 3 or more. **E** normal.

| Fracture | Exam clue |
| **Jefferson**, C1 ring | Load on the head, C1 side masses pushed apart |
| **Odontoid**, C2 | Type 1 tip, **type 2 base** (heals badly), type 3 body |
| Hangman, C2 | Both arches, strong extension |
| [[Burst::fig:sc-burst~Burst fracture.]] | **Axial load**, back wall in the canal |
| Wedge | Bending, back wall intact |

Deficit or unstable: **decompress and fix**. Stable and no deficit: brace.`, b: ['**Airway and still neck first.** Then CT, and MRI for any deficit.', 'Level: key muscles, pinprick, and always **the anus**.', '[[Burst::fig:sc-burst~Burst fracture on CT (A, B) and MRI (C, D): the back wall of the vertebra is pushed into the canal.]]: axial load, back wall in the canal.', 'Unstable or a deficit: [[back in line::fig:sc-reduction~X-ray images of a C5/6 dislocation before and after it was pulled back into line.]], **decompress and fix** within 24 hours.'], see: [['Burst fracture', 'fig:sc-burst~Burst fracture on CT (A, B) and MRI (C, D): the back wall of the vertebra is pushed into the canal.'], ['Dislocation at C5/6', 'fig:sc-dislocation~CT of the neck: the line along the back of the vertebrae breaks between C5 and C6.'], ['Before and after reduction', 'fig:sc-reduction~X-ray images of a C5/6 dislocation before and after it was pulled back into line.'], ['Move the spine in one line', 'fig:sc-vacuum~A rescue exercise on a vacuum mattress: several people keep the spine in line.'], ['Sensory level', 'osce.html#signs/level']]},
   {h: 'Patterns, two shocks, dysreflexia', v: {f: 'sc-central', cap: 'The cord is squeezed between C4 and C6 (open arrows). The patient had central cord syndrome after a motorbike accident.'}, p: `| Pattern | Signs | Typical |
| [[Central::fig:sc-central~Cord squeezed at C4 to C6.]] | **Arms much weaker than legs** | Old person, neck bent back |
| [[Half, Brown-Séquard::fig:sc-hemicord~Changed right half (arrow).]] | Same side: power, position. Other side: pain, temperature | Stab wound |
| Front | Power and pain lost, **vibration stays** | Artery, flexion injury |

| | Spinal shock | Neurogenic shock |
| What fails | **Reflexes** | **Blood pressure** |
| Signs | Floppy, no reflexes, for weeks | **Low pressure, slow pulse, warm skin** |
| Level | Any sudden severe lesion | T6 or higher |
| Do | Wait, examine again | Exclude bleeding, fluid, noradrenaline, atropine if very slow |

Mean pressure **75 to 80, up to 90 to 95 mmHg**, for 3 to 7 days. High-dose methylprednisolone is not routine.

! **Autonomic dysreflexia**, later, lesion at T6 or higher: pounding headache, sweating above, **very high pressure**, slow pulse. **Sit up, loosen clothes, empty the bladder.** Still 150 or more: a fast drug first, then check the bowel.`, b: ['Old, fell, [[arms weaker than legs::fig:sc-central~The cord is squeezed between C4 and C6 (open arrows). The patient had central cord syndrome after a motorbike accident.]], still walks: **central cord**.', '[[Half the cord::fig:sc-hemicord~T2 scan after a stab wound at T8 (photo of the screen). Arrow: changed signal in the right half of the cord.]]: same side weak, other side feels no pain.', '[[Low pressure, slow pulse, warm::lab.html#cordem/cases/c6]]: **neurogenic shock**. Look for bleeding first.', '[[Headache and high pressure::lab.html#cordem/cases/c8]] months later: **sit up, check the catheter**.'], see: [['Central cord: real MRI', 'fig:sc-central~The cord is squeezed between C4 and C6 (open arrows). The patient had central cord syndrome after a motorbike accident.'], ['Half the cord: knife wound', 'fig:sc-hemicord~T2 scan after a stab wound at T8 (photo of the screen). Arrow: changed signal in the right half of the cord.'], ['Half the cord: model', 'anat.html#cord/T8'], ['Neck injury: first hour', 'lab.html#cordem/cases/c6'], ['Dysreflexia: a case', 'lab.html#cordem/cases/c8']], q: {q: 'After a dive: pressure 80/45, pulse 48, warm skin, no movement below the chest. No bleeding is found. What is the low pressure?', o: ['Neurogenic shock', 'Spinal shock', 'Septic shock', 'Blood loss'], a: 'Neurogenic shock', w: 'The sympathetic supply is cut. Spinal shock is about lost reflexes, not about the pressure.'}},
   {h: 'What the exams ask', v: {lab: 'cordem/spine/disc', s: 7, show: 1, cap: 'The picture behind half of these questions: a disc at L4/5 (yellow) in the canal (blue).'}, p: `| The story says | The answer is |
| Cannot extend the big toe | L5 |
| Lost ankle jerk, numb little toe | S1, disc |
| Weak elbow extension, middle finger | C6/7 disc |
| Retention, saddle, lax anus | Cauda equina |
| "Not a feature of cauda equina" | Upper motor neuron signs |
| Better when sitting, cycling fine | Canal stenosis |
| Arms weaker than legs after a fall | Central cord syndrome |
| Clumsy hands, unsteady gait | Hoffmann sign |
| Past cancer, weak legs | Metastasis |
| Night sweats, disc destroyed | Tuberculosis |
| C1 fracture, wide side masses | Jefferson |
| Base of the odontoid | Type 2 |
| Pars defect; slip at L5/S1 | Spondylolysis; isthmic spondylolisthesis |
| No red flags | Stay active |

Commonest trap: **conus against cauda**. Sudden, symmetrical and brisk ankles means conus.`, b: ['Big toe: **L5**. Ankle jerk: **S1**. Middle finger: **C7**.', 'Retention and saddle: [[cauda equina::fig:sc-ces-sag~T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.]], MRI now.', 'Arms weaker than legs: [[central cord::fig:sc-central~The cord is squeezed between C4 and C6 (open arrows). The patient had central cord syndrome after a motorbike accident.]].', 'Brisk reflexes are **never** pure cauda equina.'], see: [['Disc at L4/5: real MRI', 'lab.html#cordem/spine/disc/7/0/1'], ['Cauda equina', 'fig:sc-ces-sag~T2 side view: a large L4/5 disc (arrow) blocks the bright fluid. An adolescent with cauda equina syndrome.'], ['Central cord', 'fig:sc-central~The cord is squeezed between C4 and C6 (open arrows). The patient had central cord syndrome after a motorbike accident.'], ['Six level puzzles', 'lab.html#cordem/level/l1']]}],
  k: ['No red flag, normal examination: stay active, no scan.', 'L4/5 takes L5: the big toe. L5/S1 takes S1: the ankle jerk.', 'Saddle, urine, both legs: MRI now.', 'Arms weaker than legs after a fall: central cord syndrome.', 'Low pressure with a slow pulse: neurogenic shock, but exclude bleeding first.'],
  x: [{q: 'A woman of 41 has had leg pain for a week. Today she cannot feel the toilet paper and has not passed urine. Next step?', o: ['Emergency MRI', 'Lumbar X-ray', 'Physiotherapy', 'Bone scan'], a: 'Emergency MRI', w: 'Saddle numbness and retention mean cauda equina syndrome until the MRI shows otherwise.'}, {q: 'A man of 72 who had kidney cancer has pain in the middle of the back. Both legs are 3/5. Which scan?', o: ['MRI of the whole spine', 'MRI of the lumbar spine', 'X-ray of the thoracic spine', 'Ultrasound of the kidneys'], a: 'MRI of the whole spine', w: 'Metastatic cord compression: within 24 hours, and the whole spine, because metastases often sit in several places.'}, {q: 'A man falls from a roof onto his feet. CT: L1 is crushed and its back wall is in the canal. Both legs are weak. What is the treatment?', o: ['Decompression and fixation', 'Bed rest for six weeks', 'A soft collar and painkillers', 'Discectomy at L4/5'], a: 'Decompression and fixation', w: 'Burst fracture with a deficit: remove the bone from the canal and make the spine stable.'}],
  r: [['NICE NG59. Low back pain and sciatica in over 16s', 'https://www.nice.org.uk/guidance/ng59'], ['GIRFT. National suspected cauda equina syndrome pathway. 2023', 'https://spinal.co.uk/wp-content/uploads/2023/08/National-Suspected-Cauda-Equina-Pathway-February-2023-FINAL-V1-1.pdf'], ['NICE NG234. Metastatic spinal cord compression. 2023', 'https://www.nice.org.uk/guidance/ng234'], ['Fehlings et al. Timing of surgery in acute spinal cord injury. Global Spine J 2024', 'https://doi.org/10.1177/21925682231181883']]},
 {t: 'Head trauma', m: 20, g: ['Score the GCS and recognise herniation', 'Read a trauma CT and name the bleed', 'Know who needs surgery, and lower the pressure step by step'], full: [['Head injury course', 'course.html#trauma'], ['Head injury history', 'osce.html#history/hi'], ['Unconscious patient station', 'osce.html#exam/coma']],
  s: [
   {h: 'A closed box, and how the brain moves', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'A large right subdural takes the space. The right ventricle is flat and the midline is pushed to the left.'}, p: `**Primary injury** happens in the first second. You cannot undo it. **Secondary injury** follows: low oxygen, low pressure, swelling, a growing clot. This one you prevent.

**Monro-Kellie:** brain, blood and CSF share a fixed space. First CSF and venous blood move out. When that reserve is gone, a little more volume raises the pressure steeply. So a patient can talk, then sink into coma within an hour.

**CPP = mean arterial pressure minus ICP.** A healthy brain keeps its blood flow steady when the pressure changes (**autoregulation**). An injured brain may lose this.

| Herniation | What you see |
| **Uncal** | [[Wide pupil::fig:tb-blown-pupil~Wide right pupil (B).]] on the **same** side, then weakness, mostly opposite |
| **Central** | Small, later fixed pupils, flexion, extension |
| **Subfalcine** | Shift on CT, often silent |
| **Tonsillar** | Breathing stops |

**Cushing reflex:** high pressure, **slow pulse**, irregular breathing. It is **late**. Do not wait for it.`, b: ['Primary injury: done. **Secondary injury: prevent it.**', '[[The clot takes the room::lab.html#trauma/ct/ct61/15/0/1]]. When the reserve is gone, pressure shoots up.', 'Sleepy, and a [[wide pupil::fig:tb-blown-pupil~After a head injury: drooping right lid (A), wide right pupil that does not react (B), normal left pupil (C). He was fully awake: here the nerve itself was hurt.]]: **uncal herniation**, same side as the clot.', 'High pressure, slow pulse, irregular breathing: **late**.'], see: [['Shift on CT', 'lab.html#trauma/ct/ct61/15/0/1'], ['Shift, seen from the front', 'fig:tb-herniation~Left subdural (dashed line) and shift to the right (arrow), axial and coronal. This bleed was spontaneous, but the mechanics are the same.'], ['A wide pupil', 'fig:tb-blown-pupil~After a head injury: drooping right lid (A), wide right pupil that does not react (B), normal left pupil (C). He was fully awake: here the nerve itself was hurt.'], ['Third nerve in 3D', 'anat.html#body/cn/tr:CNIII'], ['ICP pulse of a stiff brain', 'lab.html#trauma/icp/p2']], q: {q: 'A man with a right temporal clot suddenly sinks. The right pupil is 7 mm and fixed. The left arm is weak. What is happening?', o: ['Uncal herniation', 'Subfalcine herniation', 'Tonsillar herniation', 'Optic nerve injury'], a: 'Uncal herniation', w: 'The temporal lobe presses on the third nerve. The pupil shows the side of the clot.'}},
   {h: 'The first ten minutes', v: {lab: 'trauma/icp/cpp', cap: 'Real recording. The perfusion pressure stays below 60 for an hour, because ICP is raised and the blood pressure is low. This is the secondary injury you can prevent.'}, p: `**ABCDE**, with the neck held still: oxygen, stop the bleeding, glucose. Low blood pressure comes from blood loss elsewhere, not from the head.

| Goal | Value |
| Oxygen saturation | 94% or more |
| PaCO2 | 35 to 45, in transfer 35 to 38 mmHg |
| Systolic pressure | Slides: over 90, in transfer over 110. Guidelines today: **110 or more** |

**GCS: best response in each group**

| Eyes | Voice | Movement |
| 4 open | 5 oriented | 6 obeys |
| 3 to voice | 4 confused | 5 localises |
| 2 to pain | 3 wrong words | 4 withdraws |
| 1 none | 2 sounds | 3 abnormal flexion |
| | 1 none | 2 extension, 1 none |

**13 to 15** mild, **9 to 12** moderate, **3 to 8** severe: [[intubate::osce.html#exam/coma/abc]] at **8 or less**. Write E, V and M. Use the score **after** resuscitation, and repeat it: the trend counts.

Then pupils, movement of all limbs, and the history: time, mechanism, loss of consciousness, amnesia, vomiting, seizure, **blood thinners**.`, b: ['**Oxygen and blood pressure** before the scan.', '[[Eyes 4, voice 5, movement 6::lab.html#trauma/gcs]]. Write the three parts.', 'Confused sentences **V4**, wrong words **V3**, sounds **V2**.', '**8 or less: intubate.** Then the [[pupils::fig:tb-blown-pupil~After a head injury: drooping right lid (A), wide right pupil that does not react (B), normal left pupil (C). He was fully awake: here the nerve itself was hurt.]].'], see: [['GCS trainer', 'lab.html#trauma/gcs'], ['Pupils', 'fig:tb-blown-pupil~After a head injury: drooping right lid (A), wide right pupil that does not react (B), normal left pupil (C). He was fully awake: here the nerve itself was hurt.'], ['Coma station: GCS', 'osce.html#exam/coma/gcs'], ['Coma station: pupils', 'osce.html#exam/coma/pupils']], q: {q: 'A man opens his eyes to pain, makes only sounds, and bends his arms in abnormal flexion. What is the score, and what do you do?', o: ['GCS 7, intubate', 'GCS 9, observe', 'GCS 8, wait for the CT', 'GCS 6, give steroids'], a: 'GCS 7, intubate', w: 'E2 V2 M3 makes 7. At 8 or less the airway is not safe.'}},
   {h: 'Who needs a CT?', v: {lab: 'trauma/ct/ct137', s: 14, v: 2, cap: 'Bone view: a thin dark line crosses the right frontal bone. A small epidural clot lies behind it.'}, p: `**CT without contrast** is the first scan. Everyone with GCS 12 or less gets one. In mild injury use a rule.

| Canadian rule (GCS 13 to 15 with loss of consciousness, amnesia or confusion) |
| **High risk:** GCS under 15 after 2 hours, open or depressed fracture, skull base sign, **2 or more vomits**, age 65 or over |
| **Medium risk:** over 30 minutes of memory lost before the impact, dangerous mechanism |

It is not for people on blood thinners, after a seizure, or under 16.

**New Orleans** (GCS 15): headache, vomiting, over 60, intoxicated, seizure, injury above the collarbones, poor short-term memory.

**PECARN** finds children who need **no** CT. Look for:

| Under 2 years | 2 years and older |
| Altered, or not normal to the parent, **palpable fracture** | Altered, **skull base signs** |
| Swelling **not** on the forehead | Severe headache, vomiting |
| Unconscious 5 seconds or more | Any loss of consciousness |
| Severe mechanism | Severe mechanism |`, b: ['Head injury: **CT without contrast**.', 'Two vomits, age 65, GCS under 15 at two hours: [[scan::lab.html#trauma/rule]].', 'Under 2 years: a boggy swelling **not on the forehead**.', 'Any age: [[signs of a skull base fracture::fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.]].'], see: [['Small fracture, bone view', 'lab.html#trauma/ct/ct137/14/2/1'], ['CT or not? Try it', 'lab.html#trauma/rule'], ['Bruises round the eyes', 'fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.'], ['A child with a minor injury', 'lab.html#trauma/cases/c3']]},
   {h: 'Read the CT', v: {lab: 'trauma/ct/ct47', s: 7, show: 1, cap: 'A real normal CT. The dark star in the middle is the CSF round the midbrain. Learn this first.'}, p: `Right is on your left. Fresh blood and bone are white. Use three windows: Brain, Blood, Bone. Same order every time: scalp, blood, brain, **cisterns**, ventricles, midline, bone.

| White where? | Name |
| Lens, stops at the sutures | [[Epidural::lab.html#trauma/ct/ct434/16/0/1]] |
| Crescent, crosses the sutures, not the midline | [[Subdural::lab.html#trauma/ct/ct61/15/0/1]] |
| Lines in cisterns and sulci | [[Subarachnoid::lab.html#trauma/ct/ct378/9/0/1]] |
| Spots in the brain | [[Contusion::lab.html#trauma/ct/ct28/5/0/1]] |

**High pressure:** [[cisterns gone::lab.html#trauma/ct/ct61/8/0/1]], sulci gone, one ventricle squeezed, **midline shift over 5 mm** (measure at the septum).

**Hydrocephalus:** [[wide ventricles::fig:tb-hydroceph~Wide ventricles with blood.]], rounded horns, a dark rim round them. Fourth ventricle small: obstructive. All four wide: communicating.`, b: ['First the [[normal cisterns::lab.html#trauma/ct/ct47/7/0/1]]: a dark star round the midbrain.', '[[Lens: epidural::lab.html#trauma/ct/ct434/16/0/1]].', '[[Crescent: subdural::lab.html#trauma/ct/ct61/15/0/1]].', '[[Cisterns gone::lab.html#trauma/ct/ct61/8/0/1]], shift over **5 mm**: the pressure is high.'], see: [['Normal CT', 'lab.html#trauma/ct/ct47/7/0/1'], ['Epidural', 'lab.html#trauma/ct/ct434/16/0/1'], ['Subdural', 'lab.html#trauma/ct/ct61/15/0/1'], ['Subarachnoid blood', 'lab.html#trauma/ct/ct378/9/0/1'], ['Contusions', 'lab.html#trauma/ct/ct28/5/0/1'], ['Cisterns gone', 'lab.html#trauma/ct/ct61/8/0/1']], d: `**Two scores.** **Marshall:** I nothing visible; II cisterns open, shift up to 5 mm; III cisterns narrow or gone; IV shift over 5 mm; V mass removed; VI mass over 25 mL, not removed.

**Rotterdam** (1 to 6, higher is worse): cisterns normal 0, compressed 1, absent 2; shift over 5 mm 1; blood in the ventricles or subarachnoid 1; then add 1. **Epidural:** your slides give a point when it is present. The original score gives the point when it is **absent**, because an epidural has the better outlook.`},
   {h: 'Epidural and subdural: who goes to theatre?', v: {lab: 'trauma/ct/ct434', s: 16, show: 1, cap: 'A large right epidural: a bright lens. The thin line on its inner side is the dura.'}, p: `| | Epidural | Subdural |
| Vessel | **Middle meningeal artery**, often a fracture | **Bridging veins** |
| Patient | Young, **lucid interval** | Old, alcohol, blood thinners |
| Operate | **Over 30 mL**, any GCS | **Over 10 mm thick or shift over 5 mm**, any GCS |

A smaller epidural also goes to theatre if it is over 15 mm thick, shifts over 5 mm, or gives a deficit. A small subdural in coma: if GCS falls by 2 or the pupils differ.

**Subdural and time:** [[white::lab.html#trauma/ct/ct61/15/0/1]] in the first days, [[grey like brain::lab.html#trauma/ct/ct86/17/0/1]] after weeks, then [[dark::lab.html#trauma/ct/ct155/10/0/1]]. **Chronic:** an old person with weeks of confusion and unsteady walking. With symptoms: **burr holes**.

**Blood thinners: reverse and operate at the same time.**

| Drug | Give |
| Warfarin | **Vitamin K 10 mg IV and four-factor PCC** |
| Dabigatran | Idarucizumab |
| Apixaban, rivaroxaban | Four-factor PCC. Your slides also name andexanet alfa; the 2026 guideline prefers PCC, and sales in the USA ended in 2025 |`, b: ['[[Epidural::lab.html#trauma/ct/ct434/16/0/1]]: artery, lucid interval, **over 30 mL: craniotomy**.', '[[Acute subdural::lab.html#trauma/ct/ct61/15/0/1]]: **over 10 mm or shift over 5 mm**.', '[[Dark crescent::lab.html#trauma/ct/ct155/10/0/1]], weeks of confusion: **burr holes**.', 'Warfarin: **vitamin K and PCC**. Do not wait for the INR.'], see: [['Epidural', 'lab.html#trauma/ct/ct434/16/0/1'], ['Acute subdural', 'lab.html#trauma/ct/ct61/15/0/1'], ['Subdural as grey as brain', 'lab.html#trauma/ct/ct86/17/0/1'], ['Chronic subdural', 'lab.html#trauma/ct/ct155/10/0/1'], ['The artery in its groove', 'fig:tb-mma-groove~3D CT of the inside of a skull. Dots: grooves of the middle meningeal artery. Grey arrow: the back groove beside a fracture.'], ['Lucid interval: a case', 'lab.html#trauma/cases/c1']], q: {q: 'A woman of 74 on warfarin: acute left subdural with a shift of 9 mm, GCS 10, INR 3.8. What is the plan?', o: ['Vitamin K and PCC while going to theatre', 'Vitamin K, then theatre when INR is normal', 'Plasma and a repeat CT tomorrow', 'Burr holes next week'], a: 'Vitamin K and PCC while going to theatre', w: 'The shift is over 5 mm. Reverse and operate in parallel.'}},
   {h: 'Contusion, torn axons, blood in the sulci, fractures', v: {lab: 'trauma/ct/ct28', s: 5, show: 1, cap: 'Contusions at the left frontal base. Two slices higher, in the Bone view, the skull has a step.'}, p: `- **[[Contusion::lab.html#trauma/ct/ct28/5/0/1]]:** frontal base and temporal tips, under the blow or opposite (**contrecoup**). It **grows** for 24 to 72 hours. Sleepier: repeat the CT.
- **Diffuse axonal injury:** rotation tears axons. **Deep coma, nearly normal CT.** Best test: [[MRI with SWI::fig:tb-dai-swi~Black dots on SWI.]].
- **[[Subarachnoid blood::lab.html#trauma/ct/ct378/9/0/1]]:** watch for vasospasm and hydrocephalus. Much blood in the basal cisterns: exclude an aneurysm.
- **Linear fracture:** look for an epidural. **Depressed** over 5 mm, or open with torn dura: lift and repair.
- **Skull base:** [[panda eyes::fig:tb-raccoon~Bruises round both eyes.]], bruise behind the ear (Battle), CSF from nose or ear (test **beta-2 transferrin**). **No tube through the nose.**
- **Penetrating:** do not pull the object out. Antibiotics, surgeon.

**Concussion:** short loss of function, normal CT. Out of the game the same day, then six steps of at least 24 hours. Never play with symptoms: a second hit can cause deadly swelling.

Later: epilepsy, chronic subdural, hydrocephalus, low pituitary hormones, low mood.`, b: ['[[Contusions::lab.html#trauma/ct/ct28/5/0/1]] grow for 1 to 3 days. Sleepier: scan again.', 'Deep coma, calm CT: torn axons, [[MRI with SWI::fig:tb-dai-swi~MRI, SWI: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).]].', '[[Panda eyes::fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.]], clear fluid: **nothing through the nose**.', 'Concussion: **no play until all symptoms are gone**.'], see: [['Contusions', 'lab.html#trauma/ct/ct28/5/0/1'], ['Torn axons on SWI', 'fig:tb-dai-swi~MRI, SWI: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).'], ['Subarachnoid blood', 'lab.html#trauma/ct/ct378/9/0/1'], ['Panda eyes', 'fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.'], ['Depressed fracture', 'fig:tb-depressed-fx~The left frontal bone is broken and pushed inwards, with bleeding behind it.'], ['Concussion: a case', 'lab.html#trauma/cases/c7']]},
   {h: 'Lower the pressure', v: {f: 'tb-icp-sensors', cap: 'A drawing from a paper. Blue line: drain in the ventricle. Green: sensor in the brain. Orange: bolt under the dura. Purple: outside the dura.'}, p: `**Goal:** ICP 22 or less, CPP 60 to 70 mmHg. Low pressure: noradrenaline.

1. Head up 30 degrees, neck straight, sedation, no fever, sodium 140 to 145.
2. **Mannitol 0.25 to 1 g/kg** or **hypertonic saline**. With low blood pressure only **saline**. Stop mannitol when osmolality is over 320.
3. Drain CSF. Is there a new clot? Repeat the CT.
4. Last: barbiturates, **craniectomy**. It [[opens the box::fig:tb-decomp~After craniectomy.]]: fewer deaths (27 against 49 in 100), more survivors with severe disability.

**Monitor ICP** in GCS 3 to 8 with an abnormal CT, or a normal CT and two of: over 40, systolic under 90, posturing.

**Ventricular drain (EVD)** for [[hydrocephalus::fig:tb-hydroceph~Wide ventricles with blood.]], blood in the ventricles, high ICP. Burr hole 1 cm before the coronal suture, mostly right. Zero at the ear canal. Height as ordered, often 10 to 15 cm above it. Chart each hour: **ICP, volume, colour, GCS, pupils**. Clamp before moving the patient. Dangers: bleeding, infection, block, too much drainage.

**Seizures:** levetiracetam for **7 days** in severe injury, then stop.

! **No steroids**: more deaths. No long hyperventilation, only as a short bridge. No cooling to prevent.`, b: ['Head up, sedate, **mannitol or hypertonic saline**. Low pressure: saline.', '[[The blue line::fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle. Green: sensor in the brain. Orange: bolt under the dura. Purple: outside the dura.]] measures **and** drains. Zero at the ear canal.', '**No steroids.** Levetiracetam for 7 days only.', '[[Open the skull::fig:tb-decomp~CT after decompressive craniectomy: a large piece of bone is missing on the right (left side of the picture).]]: saves lives, leaves more people disabled. Tell the family.'], see: [['Where the sensors sit', 'fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle. Green: sensor in the brain. Orange: bolt under the dura. Purple: outside the dura.'], ['Low CPP: real recording', 'lab.html#trauma/icp/cpp'], ['When the number lies', 'lab.html#trauma/icp/step'], ['Wide ventricles with blood', 'fig:tb-hydroceph~CT on day 5 after a right craniectomy: wide ventricles with white blood in them.'], ['After craniectomy', 'fig:tb-decomp~CT after decompressive craniectomy: a large piece of bone is missing on the right (left side of the picture).']], d: `**Consent and the family.** A patient in coma cannot consent. In an emergency act in the patient's best interest and follow your hospital's rule for two doctors and for the next of kin. Sit down, in a quiet room, with the nurse. Say what happened, what the operation can do (save life) and what it cannot promise (the person as before). Do not give a final outlook on day one. Write down what was said. Talk only with those who may know. **Scores** such as IMPACT and CRASH help a team, not one family.

**The team:** surgeon, intensive care, nurses, physiotherapy, rehabilitation from the first days.`, q: {q: 'Severe head injury, left pupil now wide, blood pressure 88/50. Which drug for the brain pressure?', o: ['Hypertonic saline', 'Mannitol 1 g/kg', 'Methylprednisolone', 'Furosemide'], a: 'Hypertonic saline', w: 'Mannitol makes the patient lose water and the pressure falls further. Steroids increase deaths.'}},
   {h: 'What the exams ask', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'The most asked picture: a crescent with midline shift. Thick or shifted means surgery.'}, p: `| The story says | The answer is |
| Wakes, talks, then coma | Epidural, middle meningeal artery |
| Crescent with shift | Surgery. One key says "decompressive craniectomy" |
| Old, weeks of confusion, mixed density | Chronic subdural, burr holes |
| Warfarin, fall, new weakness | Subdural |
| Coma from the start, tiny bleeds | Diffuse axonal injury |
| Panda eyes, fluid from the ear | Skull base fracture |
| GCS 7, pulse falls to 30 | Urgent CT of the brain |
| Cheyne-Stokes breathing | Raised ICP |
| Not a contrecoup injury | Epidural |
| E2, inappropriate words, withdraws | 2 + 3 + 4 = 9 |
| Crescent, pressure 230/200 | Key: about 140 systolic (borrowed from brain haemorrhage; after trauma never let it fall low) |

Commonest trap: one slide case has an epidural on the **right** and a sluggish **left** pupil. Expect the pupil on the **same side** as the clot.`, b: ['Crescent: [[veins::lab.html#trauma/ct/ct61/15/0/1]]. Lens: [[artery::lab.html#trauma/ct/ct434/16/0/1]].', '[[Voice::lab.html#trauma/gcs]]: confused 4, wrong words 3, sounds 2.', 'Coma and calm CT: [[torn axons::fig:tb-dai-swi~MRI, SWI: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).]].', 'The [[wide pupil::fig:tb-blown-pupil~After a head injury: drooping right lid (A), wide right pupil that does not react (B), normal left pupil (C). He was fully awake: here the nerve itself was hurt.]] is on the **same side** as the clot.'], see: [['Epidural', 'lab.html#trauma/ct/ct434/16/0/1'], ['Subdural', 'lab.html#trauma/ct/ct61/15/0/1'], ['Torn axons', 'fig:tb-dai-swi~MRI, SWI: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).'], ['Twelve scans: test yourself', 'lab.html#trauma/ct/test']]}],
  k: ['Oxygen and blood pressure first. One bad spell harms the brain.', 'GCS 8 or less: intubate. Sleepy with a wide pupil: herniation.', 'Epidural over 30 mL, subdural over 10 mm or shift over 5 mm: surgery.', 'Mannitol or hypertonic saline, no steroids, levetiracetam for 7 days.', 'Coma with a calm CT: torn axons, MRI with SWI.'],
  x: [{q: 'A man of 24 hit by a car is GCS 14. CT: a lens-shaped clot of 40 mL on the right. What next?', o: ['Craniotomy', 'Repeat CT in 24 hours', 'Burr holes next week', 'Dexamethasone'], a: 'Craniotomy', w: 'An epidural over 30 mL is removed whatever the GCS.'}, {q: 'A woman of 47 opens her eyes to voice, says single words that do not fit, and pushes your hand away from the painful place. What is her GCS?', o: ['11', '12', '10', '9'], a: '11', w: 'E3, V3, M5. Words that do not fit are V3. Confused sentences would be V4.'}, {q: 'A man of 52, GCS 6, left arm extends to pain. Blood pressure and CT are normal. Should ICP be monitored?', o: ['Yes: over 40 and posturing', 'No: the CT is normal', 'No: the blood pressure is normal', 'Only after a second seizure'], a: 'Yes: over 40 and posturing', w: 'With a normal CT, two of three are enough: over 40, systolic under 90, posturing.'}],
  r: [['Carney et al. Severe traumatic brain injury, 4th edition. Neurosurgery 2017', 'https://doi.org/10.1227/NEU.0000000000001432'], ['NICE NG232. Head injury. 2023', 'https://www.nice.org.uk/guidance/ng232'], ['Hutchinson et al. Decompressive craniectomy (RESCUEicp). N Engl J Med 2016', 'https://doi.org/10.1056/NEJMoa1605215'], ['Muralidharan. External ventricular drains. Surg Neurol Int 2015', 'https://doi.org/10.4103/2152-7806.157620']]},
 {t: 'Brain tumours', m: 20, g: ['Suspect a tumour from the story and choose the right scan', 'Name the common tumours from place, age and contrast pattern', 'Explain surgery, biopsy, radiotherapy, drugs and steroids'], full: [['Brain tumour course', 'course.html#tumour'], ['Raised pressure history', 'osce.html#history/headache/press']],
  s: [
   {h: 'The story runs over weeks', v: {f: 'tu-gbm1', cap: 'MRI with contrast: a ring in the left hemisphere, 54 by 38 mm, pushes the midline. The published patient, 73, could not find words.'}, p: `Time tells you the group of disease.

| It takes | Think of |
| Seconds to minutes | **Vascular:** infarct, bleed |
| Hours to days | **Infection** or **metabolic:** fever, glucose, sodium, drugs |
| **Weeks to months** | **Tumour**, chronic subdural, abscess |

**Four ways a tumour shows itself**

1. **Raised pressure:** headache worse on lying, coughing or waking, vomiting, [[swollen discs::fig:tu-papil~A swollen optic disc with a red haemorrhage at its edge.]]. At the start the classic morning headache is uncommon.
2. **A seizure**, in about 20 to 40%.
3. **A focal sign that spreads:** hand, then arm, then leg.
4. **A change of person**, slow thinking, apathy.

| Place | Sign |
| Frontal | Apathy, weak opposite side |
| Left temporal | Wrong words |
| Parietal | Neglect, sensory loss |
| Occipital | Half the field gone |
| Cerebellum | Unsteady, vomiting |
| Pituitary | Both outer fields, hormones |

! Swollen discs, drowsiness or a new focal sign: scan **now**. No lumbar puncture.`, b: ['Seconds: vessel. Days: infection, metabolic. **Weeks: tumour.**', 'Pressure, seizure, focal sign, change of person.', 'Headache for weeks and a weak arm: [[a mass::lab.html#tumour/mri/ring/16/1/1]].', '[[Swollen discs::fig:tu-papil~A swollen optic disc with a red haemorrhage at its edge.]]: scan now, **no lumbar puncture**.'], see: [['A ring: scroll the MRI', 'lab.html#tumour/mri/ring/16/1/1'], ['Swollen optic disc', 'fig:tu-papil~A swollen optic disc with a red haemorrhage at its edge.'], ['Raised pressure history', 'osce.html#history/headache/press'], ['Losing his words: a case', 'lab.html#tumour/cases/c2']], q: {q: 'A man has had a headache every morning for six weeks, and it gets worse. His left arm is now weak. What is the main worry?', o: ['A mass in the brain', 'Migraine with aura', 'Tension-type headache', 'A small stroke'], a: 'A mass in the brain', w: 'Weeks of worsening with a focal sign mean a mass until the scan shows otherwise.'}},
   {h: 'Read the scan of a mass', v: {f: 'tu-cleft', cap: 'T2: a dark mass outside the brain. Black arrowhead: thin line of CSF. White arrowhead: cortex pushed in. This was a fibrous tumour of the dura.'}, p: `**MRI with contrast** is the test. CT without contrast is for emergencies: blood, shift, wide ventricles, calcium.

1. **Inside or outside the brain?** Outside (**extra-axial**): a [[line of CSF::fig:tu-cleft~Mass outside the brain.]], cortex pushed in, broad base on the dura.
2. **Contrast** shows where the barrier leaks.

| Pattern | Think of |
| Ring | Glioblastoma, metastasis, **abscess** |
| Solid and even | Meningioma, lymphoma |
| [[None::lab.html#tumour/mri/nonenh/13/2/1]] | Lower-grade glioma, mostly |

3. **Oedema** is vasogenic: it follows the [[white matter::lab.html#tumour/mri/ring/15/0/1]] like fingers.
4. **Danger:** shift, herniation, [[blocked ventricles::fig:tu-hydro~Cyst (C), wide ventricles (D).]], [[blood in the tumour::fig:tu-melmet~Two metastases with blood (arrows).]].

An **abscess** is the ring you must not miss: thin smooth wall, centre **dark on ADC** because pus is thick. In glioblastoma the centre is usually bright on ADC.`, b: ['First question: [[outside the brain::fig:tu-cleft~T2: a dark mass outside the brain. Black arrowhead: thin line of CSF. White arrowhead: cortex pushed in. This was a fibrous tumour of the dura.]] or inside?', '[[Ring::lab.html#tumour/mri/ring/16/1/1]]: glioblastoma, metastasis or **abscess**.', '[[Blue is oedema::lab.html#tumour/mri/ring/15/0/1]]. This is the part that steroids shrink.', 'Danger: shift, [[blocked ventricles::fig:tu-hydro~T2 MRI: a bright cyst at the back (C) and wide side ventricles (D). The CSF is blocked.]], bleeding.'], see: [['Ring after contrast', 'lab.html#tumour/mri/ring/16/1/1'], ['Oedema on FLAIR', 'lab.html#tumour/mri/ring/15/0/1'], ['No enhancement', 'lab.html#tumour/mri/nonenh/13/2/1'], ['Outside the brain', 'fig:tu-cleft~T2: a dark mass outside the brain. Black arrowhead: thin line of CSF. White arrowhead: cortex pushed in. This was a fibrous tumour of the dura.'], ['Blocked CSF', 'fig:tu-hydro~T2 MRI: a bright cyst at the back (C) and wide side ventricles (D). The CSF is blocked.'], ['Blood in metastases', 'fig:tu-melmet~Plain CT: two melanoma metastases with blood in them (arrows).']], q: {q: 'A thin smooth ring after contrast. The centre is dark on the ADC map. What comes first on your list?', o: ['Abscess', 'Glioblastoma', 'Meningioma', 'Schwannoma'], a: 'Abscess', w: 'Thick pus stops water from moving. Call neurosurgery the same day.'}},
   {h: 'Gliomas: inside the brain', v: {lab: 'tumour/mri/callosum', s: 14, v: 1, show: 1, cap: 'Real glioma after contrast. It crosses the corpus callosum to the other side.'}, p: `| | Glioblastoma | Astrocytoma | Oligodendroglioma |
| IDH gene | **Normal** (wildtype) | Mutant | Mutant |
| 1p/19q | Intact | Intact | **Both lost** |
| Grade | 4 | 2 to 4 | 2 or 3 |
| Age | Often over 60 | Younger | Younger |
| Clue | Thick ring, crosses the [[corpus callosum::lab.html#tumour/mri/callosum/14/1/1]] | Little or no contrast | Frontal, [[calcium::fig:tu-oligo~Oligodendroglioma with calcium.]], seizure |
| Microscope | [[Necrosis in a fence::fig:tu-palis~Dead tissue with a fence of cells.]], new vessels | Many spread cells | Fried-egg cells |

**Glioblastoma** is the most common malignant tumour that starts in the adult brain. It grows along white matter, so the surgeon can never remove the last cell.

**Treatment:** safe removal, then radiotherapy for 6 weeks with daily **temozolomide**, then 6 monthly cycles. In the main trial median survival was 14.6 months. **MGMT** methylation means that temozolomide works better.`, b: ['Old patient, [[across the callosum::lab.html#tumour/mri/callosum/14/1/1]] or a [[thick ring::fig:tu-gbmset~Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: bright dead centre (arrow).]]: **glioblastoma**, grade 4.', '**IDH mutant and 1p/19q lost**: oligodendroglioma. [[Look for calcium::fig:tu-oligo~Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow map (d).]].', 'Microscope: [[necrosis in a fence::fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.]] and new vessels.', '[[Near language::lab.html#tumour/mri/left/15/1/1]] remove only what is safe. Then **radiotherapy with temozolomide**.'], see: [['Across the callosum', 'lab.html#tumour/mri/callosum/14/1/1'], ['Glioblastoma, four views', 'fig:tu-gbmset~Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: bright dead centre (arrow).'], ['Oligodendroglioma', 'fig:tu-oligo~Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow map (d).'], ['Necrosis in a fence', 'fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.'], ['Rings near language areas', 'lab.html#tumour/mri/left/15/1/1']]},
   {h: 'Outside the brain: meningioma, schwannoma, pituitary', v: {f: 'tu-mening', cap: 'Small right frontal meningioma: T2 (A), FLAIR (B), after contrast (C, D). The circle shows the dural tail.'}, p: `| | [[Meningioma::fig:tu-mening~Meningioma with a dural tail.]] | [[Schwannoma::fig:tu-vs~Right vestibular schwannoma.]] |
| From | **Arachnoid** cells | Sheath of CN8 |
| Who | Women, over 50; most common tumour that starts in the skull | One-sided **hearing loss**, tinnitus |
| Scan | On the dura, even contrast, **dural tail** | Cerebellopontine angle, ear canal |
| Microscope | [[Whorls, psammoma bodies::fig:tu-psammoma~Meningioma: whorls and psammoma bodies (arrows).]] | Dense (Antoni A) and loose (Antoni B) areas |
| Treat | Small, silent: MRI each year. Else remove | Watch, radiosurgery or surgery |

**Pituitary adenoma.** It harms by pressure or by hormones.

- Pressure on the [[chiasm::fig:tu-pit~Chiasm lifted (arrow).]]: [[both outer fields::fig:tu-field~Both outer fields lost.]] are lost.
- Prolactin: no periods, milk, low libido. Growth hormone: big hands and jaw. ACTH: Cushing. Or too little of all.
- Measure **prolactin** and **cortisol** before any operation. Prolactinoma: **cabergoline** first. Most others: surgery through the nose.

! **Apoplexy:** sudden headache, loss of sight, double vision, low blood pressure. Give **hydrocortisone** first.`, b: ['Broad on the dura with a [[tail::fig:tu-mening~Small right frontal meningioma: T2 (A), FLAIR (B), after contrast (C, D). The circle shows the dural tail.]]: **meningioma**.', 'Deaf in one ear: [[vestibular schwannoma::fig:tu-vs~After contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.]]. Both ears: NF2.', '[[Chiasm lifted::fig:tu-pit~Pituitary tumour from the side (left) and from the front (right). The arrow marks the chiasm, lifted and flattened.]]: both [[outer fields::fig:tu-field~C left eye, D right eye. Black is the part not seen: the outer half on each side.]] are lost.', 'Prolactinoma: **tablets first**. [[Apoplexy::fig:ha-apoplexy~MRI without contrast: bright blood in a pituitary tumour (marked with a ruler).]]: **hydrocortisone first**.'], see: [['Meningioma', 'fig:tu-mening~Small right frontal meningioma: T2 (A), FLAIR (B), after contrast (C, D). The circle shows the dural tail.'], ['Whorls and psammoma', 'fig:tu-psammoma~Meningioma: cells turn round each other in whorls. Arrows: psammoma bodies, round grains of calcium.'], ['Schwannoma', 'fig:tu-vs~After contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.'], ['Pituitary and chiasm', 'fig:tu-pit~Pituitary tumour from the side (left) and from the front (right). The arrow marks the chiasm, lifted and flattened.'], ['The fields', 'fig:tu-field~C left eye, D right eye. Black is the part not seen: the outer half on each side.'], ['Pituitary apoplexy', 'fig:ha-apoplexy~MRI without contrast: bright blood in a pituitary tumour (marked with a ruler).']], q: {q: 'A woman of 30 has no periods and milk from both breasts. MRI: a pituitary tumour. Prolactin is very high, sight is normal. What is the first treatment?', o: ['Cabergoline', 'Surgery through the nose', 'Radiotherapy', 'Hydrocortisone'], a: 'Cabergoline', w: 'Prolactinomas shrink on a dopamine agonist. Surgery is for failure, or sight that fails quickly.'}},
   {h: 'Metastases and lymphoma', v: {f: 'tu-mets', cap: 'From the front, T2 left, contrast right. A ring with wide oedema in the right frontal lobe (arrow) and a small second lesion nearer the midline.'}, p: `**Metastases** are the most common malignant brain tumours in adults. They come from **lung, breast, melanoma, kidney and bowel**. Round, often several, at the **border of grey and white matter**, ring after contrast, much oedema.

- **Bleeding** ones: [[melanoma::fig:tu-melmet~Two metastases with blood (arrows).]], kidney, choriocarcinoma.
- No known cancer: CT of chest, abdomen and pelvis.
- One to four: **radiosurgery**. One large with pressure: surgery, then radiosurgery. Many: drugs that fit the cancer, or whole-brain radiotherapy.

**Primary CNS lymphoma.** B cells, **CD20 positive**. With HIV or a transplant it goes with **EBV**. [[Solid and even::fig:tu-pcnsl~Lymphoma (circles).]], dark on ADC, beside the ventricles.

! Possible lymphoma and a stable patient: **no steroid before the biopsy**. It can melt away. Treatment is high-dose methotrexate, not removal.`, b: ['Several round rings at the grey-white border: [[metastases::fig:tu-mets~From the front, T2 left, contrast right. A ring with wide oedema in the right frontal lobe (arrow) and a small second lesion nearer the midline.]].', 'Blood inside: think of [[melanoma::fig:tu-melmet~Plain CT: two melanoma metastases with blood in them (arrows).]] or kidney.', 'Even, beside the ventricle: [[lymphoma::fig:tu-pcnsl~Lymphoma, right frontal lobe (circles). Even enhancement (A) and dark on the ADC map (C).]]. CD20, EBV.', 'Lymphoma possible: **biopsy before steroids**.'], see: [['Metastases', 'fig:tu-mets~From the front, T2 left, contrast right. A ring with wide oedema in the right frontal lobe (arrow) and a small second lesion nearer the midline.'], ['Bleeding metastases', 'fig:tu-melmet~Plain CT: two melanoma metastases with blood in them (arrows).'], ['Lymphoma', 'fig:tu-pcnsl~Lymphoma, right frontal lobe (circles). Even enhancement (A) and dark on the ADC map (C).'], ['Breast cancer: a case', 'lab.html#tumour/cases/c8']]},
   {h: 'Children and families', v: {f: 'tu-pilo', cap: 'Pilocytic astrocytoma: a sharp cyst in the right cerebellum, T1 (A), T2 (B). This patient was 24.'}, p: `| Tumour | Scan | Microscope |
| **[[Pilocytic astrocytoma::fig:tu-pilo~Cerebellar cyst.]]**, grade 1 | Cerebellar **cyst with bright nodule** | Hair-like cells, **Rosenthal fibres** |
| **[[Medulloblastoma::fig:tu-medullo~Mass in the fourth ventricle.]]**, grade 4 | Solid, **midline** | Small dark cells, **Homer Wright rosettes**; spreads in the CSF |
| Ganglioglioma | Temporal cyst, nodule, calcium; epilepsy | Neurons and glia |
| [[Haemangioblastoma::fig:tu-hblast~Ring in the right cerebellum.]], adults | Cerebellar cyst with nodule | Made of small vessels |

| Syndrome | Gene on | Look for |
| **NF1** | 17 | [[Brown spots::fig:sl-cal-lisch~Brown spot, Lisch nodules.]], armpit freckles, Lisch nodules, optic glioma. A nerve tumour that grows fast and hurts: **malignant nerve sheath tumour** |
| **NF2** | 22 | [[Both hearing nerves::fig:tu-nf2~Both ear canals (arrows).]], meningioma |
| **Von Hippel-Lindau** | 3p | Haemangioblastoma, **clear cell kidney cancer**, phaeochromocytoma |
| Tuberous sclerosis | 9, 16 | Seizures, pale spots, facial bumps |`, b: ['[[Cyst in the cerebellum::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum, T1 (A), T2 (B). This patient was 24.]], child, Rosenthal fibres: **pilocytic**.', '[[Solid midline mass::fig:tu-medullo~A boy of five: a solid mass fills the fourth ventricle behind the brainstem.]], rosettes: **medulloblastoma**.', '[[Both hearing nerves::fig:tu-nf2~Schwannomas in both ear canals (arrows): NF2.]]: NF2. [[Brown spots::fig:sl-cal-lisch~Signs of NF1: a brown skin spot and Lisch nodules on the iris (arrows).]]: NF1.', '[[Haemangioblastoma::fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum. Right: the blood flow map is red, because the tumour is made of vessels.]] and kidney cancer: **von Hippel-Lindau**, 3p.'], see: [['Pilocytic astrocytoma', 'fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum, T1 (A), T2 (B). This patient was 24.'], ['Medulloblastoma', 'fig:tu-medullo~A boy of five: a solid mass fills the fourth ventricle behind the brainstem.'], ['Haemangioblastoma', 'fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum. Right: the blood flow map is red, because the tumour is made of vessels.'], ['Spots and Lisch nodules', 'fig:sl-cal-lisch~Signs of NF1: a brown skin spot and Lisch nodules on the iris (arrows).'], ['NF2', 'fig:tu-nf2~Schwannomas in both ear canals (arrows): NF2.'], ['Tuberous sclerosis', 'fig:tu-tsc~CT: calcified nodules along the ventricles (arrows).']]},
   {h: 'Treatment, and the talk', v: {lab: 'tumour/mri/ring', s: 15, v: 0, show: 1, cap: 'Real glioma on FLAIR. Blue: oedema, the part a steroid shrinks. Yellow: dead tissue or tumour that does not enhance. Red: tumour that enhances.'}, p: `**First hours:** [[oedema::lab.html#tumour/mri/ring/15/0/1]] with signs: **dexamethasone** 4 to 16 mg a day, then taper. About to herniate: mannitol or hypertonic saline, CT, surgeon. Blocked CSF: a drain. Seizure: levetiracetam. **No seizure: no long-term seizure drug.**

| Step | Goal |
| **Removal** | Name, room, often time. Only as much as is **safe** |
| **Biopsy** | The name, when removal would harm, or for lymphoma |
| **Radiotherapy** | Cells that are left; small targets in few doses (**radiosurgery**) |
| **Chemotherapy** | Temozolomide for glioma, methotrexate for lymphoma |

**The talk.** Sit down, alone with the patient and the people **the patient chooses**. Ask what they know and what they want to know. Say the name, stop, listen. Then: what can be done, what it can cost (speech, movement), what happens without it. This is **informed consent**. Tumours can take language and judgement, so ask early who should decide later. Keep records private. The plan comes from a **team**: surgery, oncology, radiology, pathology, nurses, rehabilitation, palliative care.`, b: ['Steroid for the [[oedema::lab.html#tumour/mri/ring/15/0/1]], lowest dose, then taper.', 'Seizure drug only **after a seizure**.', '[[Remove what is safe::fig:tu-awake~Awake surgery. Numbered tags mark points where a small current changed speech or movement.]], or biopsy for the name.', 'Ask first, tell step by step, respect **privacy and choice**.'], see: [['Awake surgery', 'fig:tu-awake~Awake surgery. Numbered tags mark points where a small current changed speech or movement.'], ['Radiotherapy plan', 'fig:tu-rtplan~Plan for a tumour of the pons, seen from the side. Blue: the target. Green, yellow, pink: lines of falling dose.'], ['Motor fibres near a tumour', 'fig:tu-tract~The motor fibres (pink) 2 to 3 mm behind a ring-shaped tumour.'], ['First steps: a case', 'lab.html#tumour/cases/c7']]},
   {h: 'What the exams ask', v: {f: 'tu-psammoma', cap: 'Meningioma under the microscope: cells turn round each other in whorls. Arrows: psammoma bodies, round grains of calcium.'}, p: `| The story says | The answer is |
| Child, cerebellar cyst, Rosenthal fibres | Pilocytic astrocytoma |
| Child, midline cerebellum, small dark cells | Medulloblastoma |
| Which one spreads in the CSF? | Medulloblastoma |
| Crosses the callosum, necrosis | Glioblastoma, IDH wildtype |
| IDH mutant, 1p/19q lost | Oligodendroglioma |
| Whorls, psammoma, dural tail | Meningioma, arachnoid cells |
| "Which is extra-axial?" | Meningioma |
| Hearing loss, compact and loose areas | Schwannoma |
| Both eighth nerves | NF2 |
| Optic glioma, brown spots | NF1 |
| Cerebellum, small vessels, 3p | Von Hippel-Lindau |
| Many lesions, CD20 | Lymphoma, EBV |
| Oedema in white matter | Vasogenic, steroids help |

Commonest trap: **cyst with a nodule** in the cerebellum. In a child pilocytic astrocytoma, in an adult haemangioblastoma.`, b: ['[[Whorls and psammoma::fig:tu-psammoma~Meningioma: cells turn round each other in whorls. Arrows: psammoma bodies, round grains of calcium.]]: meningioma.', '[[Necrosis in a fence::fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.]]: glioblastoma.', 'Cyst with nodule: child [[pilocytic::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum, T1 (A), T2 (B). This patient was 24.]], adult [[haemangioblastoma::fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum. Right: the blood flow map is red, because the tumour is made of vessels.]].', 'Spreads in the CSF: **medulloblastoma**.'], see: [['Name the picture', 'lab.html#tumour/pics/test'], ['Whorls and psammoma', 'fig:tu-psammoma~Meningioma: cells turn round each other in whorls. Arrows: psammoma bodies, round grains of calcium.'], ['Necrosis in a fence', 'fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.'], ['Ring: real MRI', 'lab.html#tumour/mri/ring/16/1/1']]}],
  k: ['Weeks of worsening with a focal sign: a mass until imaged.', 'Outside or inside the brain is the first question on the scan.', 'Ring: glioblastoma, metastasis or abscess. Look at the ADC map.', 'Possible lymphoma: biopsy before steroids.', 'Steroids treat oedema, not the tumour.'],
  x: [{q: 'A woman of 52 has a slowly growing headache. MRI: a mass on the dura, even contrast, a dural tail. Where do its cells come from?', o: ['Arachnoid', 'Oligodendrocytes', 'Schwann cells', 'Ependyma'], a: 'Arachnoid', w: 'This is a meningioma. It pushes the brain from outside.'}, {q: 'A man of 36 has a cerebellar cyst with a nodule made of small vessels. His brother had the same. What else do you look for?', o: ['Kidney tumours', 'Brown skin spots', 'Tumours of both ear nerves', 'Pale patches on the skin'], a: 'Kidney tumours', w: 'Von Hippel-Lindau disease, gene on 3p: kidney cancer, retina, phaeochromocytoma.'}, {q: 'A stable woman with HIV has an even bright mass beside the ventricle, dark on ADC. What should wait until after the biopsy?', o: ['Dexamethasone', 'Levetiracetam', 'Paracetamol', 'The HIV test'], a: 'Dexamethasone', w: 'Steroids can melt a lymphoma and leave no diagnosis.'}],
  r: [['Louis et al. WHO classification of CNS tumours. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab106'], ['Weller et al. EANO guidelines on diffuse gliomas. Nat Rev Clin Oncol 2021', 'https://doi.org/10.1038/s41571-020-00447-z'], ['Goldbrunner et al. EANO guideline on meningiomas. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab150'], ['Vogelbaum et al. Brain metastases: ASCO-SNO-ASTRO. J Clin Oncol 2022', 'https://doi.org/10.1200/JCO.21.02314']]},
 {t: 'Subarachnoid haemorrhage and the vessels', m: 18, g: ['Prove or exclude subarachnoid haemorrhage in a thunderclap headache', 'Know the dangers after an aneurysm bleed, day by day', 'Find the cause of a brain haemorrhage and treat the first hour'], full: [['Brain haemorrhage, stroke course', 'course.html#stroke/8'], ['Headaches that kill or blind', 'course.html#headache/5'], ['Haemorrhage history', 'osce.html#history/headache/sah']],
  s: [
   {h: 'Thunderclap', v: {f: 'sah', cap: 'CT without contrast. A: blood in front of the brainstem (arrow). B: from the side, blood in the third and fourth ventricles (arrows).'}, p: `**The worst headache of my life, at its peak within a minute.** This is subarachnoid haemorrhage (SAH) until excluded.

Also vomiting, a short loss of consciousness, a seizure. [[Neck stiffness::osce.html#signs/stiff]] can take hours. About one in ten had a smaller warning headache in the weeks before.

Examine: GCS, pupils, neck, power, discs. A painful [[third nerve palsy with a wide pupil::osce.html#signs/iii]] means an aneurysm of the posterior communicating artery.

| Sudden headache, also think of | Clue |
| Brain haemorrhage | Focal sign from the start |
| Clot in the veins | Pregnancy, the pill, [[white sinus::fig:ha-cord~CT: fresh clot makes the sagittal sinus white (arrows).]] |
| Reversible vasoconstriction | Thunderclaps again and again |
| Dissection | Neck pain, Horner sign |
| [[Pituitary apoplexy::fig:ha-apoplexy~Bright blood in a pituitary tumour.]] | Loss of sight, low pressure |

! Ask for the **time from nothing to the worst pain**, and write down the hour it began. The value of the CT depends on it.`, b: ['Worst pain **within a minute**: [[blood::fig:sah~CT without contrast. A: blood in front of the brainstem (arrow). B: from the side, blood in the third and fourth ventricles (arrows).]] until excluded.', 'Neck stiffness can come **hours later**.', '[[Third nerve palsy, wide pupil::osce.html#signs/iii]]: an aneurysm presses.', 'Write down **the hour it began**.'], see: [['Blood on CT', 'fig:sah~CT without contrast. A: blood in front of the brainstem (arrow). B: from the side, blood in the third and fourth ventricles (arrows).'], ['Neck stiffness', 'osce.html#signs/stiff'], ['Third nerve palsy', 'osce.html#signs/iii'], ['History: haemorrhage', 'osce.html#history/headache/sah'], ['A case in the gym', 'lab.html#headache/cases/gym']]},
   {h: 'Prove it', v: {f: 'ha-sah', cap: 'CT without contrast: white blood in the basal cisterns (A, arrow), the fourth ventricle (A, arrowhead) and the Sylvian fissures (B, arrowheads).'}, p: `1. **CT without contrast now.**
2. Done **within 6 hours**, good scanner, expert reader, alert patient, normal examination: a negative CT is usually enough.
3. Later, or something does not fit: **lumbar puncture**. Look for many red cells that do not clear, and [[yellow CSF::fig:in-csf-xantho~Yellow CSF, left.]] (xanthochromia), best from 12 hours on. Some centres do a CT angiogram instead.
4. Blood found: **CT angiogram**. Not clear, or treatment planned: **catheter angiogram (DSA)**, the gold standard. Coils can go in during the same session.

**Trauma or aneurysm?**

| Blood mainly in | Suggests |
| [[Sulci on the surface::lab.html#trauma/ct/ct402/11/0/1]], near bruised brain | Trauma |
| **Basal cisterns** and Sylvian fissures | **Aneurysm** |

Over all patients, trauma is the most common cause. Of the **spontaneous** bleeds about 80% come from an aneurysm. Did the headache come **before** the fall? Then do the angiogram.`, b: ['**CT without contrast**, now. [[White cisterns and fissures::fig:ha-sah~CT without contrast: white blood in the basal cisterns (A, arrow), the fourth ventricle (A, arrowhead) and the Sylvian fissures (B, arrowheads).]].', 'Negative after 6 hours: **lumbar puncture**, [[yellow CSF::fig:in-csf-xantho~Left: yellow CSF (xanthochromia). Right: normal.]].', 'Blood found: **CT angiogram**, then [[catheter angiogram::fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).]].', '[[Blood in the sulci::lab.html#trauma/ct/ct402/11/0/1]] after a crash: trauma. Thick in the cisterns: aneurysm?'], see: [['Cisterns and fissures', 'fig:ha-sah~CT without contrast: white blood in the basal cisterns (A, arrow), the fourth ventricle (A, arrowhead) and the Sylvian fissures (B, arrowheads).'], ['Traumatic, in the sulci', 'lab.html#trauma/ct/ct402/11/0/1'], ['Widespread blood, head injury set', 'lab.html#trauma/ct/ct378/9/0/1'], ['Yellow CSF', 'fig:in-csf-xantho~Left: yellow CSF (xanthochromia). Right: normal.'], ['Catheter angiogram', 'fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).']], d: 'The scan "Widespread blood" comes from a collection of head scans. The data do not say whether trauma or an aneurysm caused it. So use it to learn the **pattern**, and say so when you teach.', q: {q: 'Thunderclap headache 20 hours ago. The patient is alert, the CT is normal. What next?', o: ['Lumbar puncture', 'Discharge with a triptan', 'EEG', 'Repeat CT in a week'], a: 'Lumbar puncture', w: 'After 6 hours a normal CT does not exclude the bleed.'}},
   {h: 'The aneurysm', v: {f: 'os-willis', cap: 'Drawing of the circle of Willis. Aneurysms sit where the arteries branch, mostly in the front half.'}, p: `A **berry (saccular) aneurysm** is a thin sac at a branch of the circle of Willis. There the muscle layer of the wall is weak, and the stream of blood pushes it out.

**Places:** anterior communicating, posterior communicating, **middle cerebral**, tip of the basilar. Most are in the front half.

| Risk | |
| Can change | **Smoking, high blood pressure**, much alcohol, cocaine |
| Cannot change | Female sex, **two or more close relatives**, polycystic kidneys, connective tissue disease |

Pathology exams add cerebral atherosclerosis and an **uneven circle of Willis**.

**Not yet burst:** on average about 1 in 100 bursts each year. The risk grows with size (over 7 mm), place, smoking and blood pressure. Small ones are often watched with scans. Large, growing or symptomatic ones are closed.

**Other types:** after infection of a heart valve (mycotic), and after trauma. A blow to the side of the neck can tear a **vertebral artery** and fill the base with blood.`, b: ['[[Where arteries branch::fig:os-willis~Drawing of the circle of Willis, seen from below. Aneurysms sit where the arteries branch.]], mostly in the front half.', 'Ask about **smoking, blood pressure, family, kidneys**.', '[[This is one::fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).]]: A in the circle, B in 3D.', 'Not burst: about **1 in 100 a year**. Small ones are often watched.'], see: [['Circle of Willis', 'fig:os-willis~Drawing of the circle of Willis, seen from below. Aneurysms sit where the arteries branch.'], ['A real aneurysm', 'fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).']], q: {q: 'A woman has polycystic kidneys. Her mother and her sister had burst aneurysms. What do you offer?', o: ['An MR angiogram of the brain', 'A lumbar puncture', 'Nimodipine for life', 'A plain CT each year'], a: 'An MR angiogram of the brain', w: 'Two close relatives, or polycystic kidneys with a family history, are reasons to look for an aneurysm.'}},
   {h: 'After the bleed: day by day', v: {f: 'spasm', cap: 'Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).'}, p: `| Danger | When | Do |
| **Bleeds again** | First 24 hours | Close the aneurysm **within 24 hours**: coil or clip |
| **Hydrocephalus** | First days | [[Ventricular drain (EVD)::fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.]] |
| **Vasospasm**, delayed ischaemia | **Day 4 to 14** | **Nimodipine 60 mg every 4 hours for 21 days**, normal blood volume. New deficit: raise the pressure, open the artery by catheter |
| **Low sodium** | First 2 weeks | Give salt. **Never restrict fluid** |
| Seizures | Early | Treat them. Avoid phenytoin |

**Coil** (from inside, through the groin or wrist) is preferred for many aneurysms that both methods can treat, when the patient is in good condition. **Clip** (open surgery) is good for many middle cerebral ones, or when a clot must come out. A vascular team decides.

Until it is closed: intensive care, calm, pain relief, no big swings of blood pressure. Many units keep systolic **under 160**. Stop and reverse blood thinners.

Drowsy on day 2 with [[wide ventricles::fig:vt-cbl-hydro~Wide ventricles (arrows), here from another cause.]]: hydrocephalus. New weakness on day 7 with no new blood: [[vasospasm::fig:spasm~Aneurysm (A, B), later spasm (C).]].`, b: ['Day 1: it can **bleed again**. Coil or clip within 24 hours.', 'Sleepy in the first days: [[hydrocephalus::fig:vt-cbl-hydro~FLAIR MRI: wide side ventricles with a bright rim of fluid (arrows). The cause here was a swollen cerebellum, not an aneurysm.]], a [[drain::fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.]].', 'Day 4 to 14: [[vasospasm::fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).]]. **Nimodipine for 21 days.**', 'Low sodium: **give salt, do not restrict fluid**.'], see: [['Aneurysm, then spasm', 'fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).'], ['Wide ventricles', 'fig:vt-cbl-hydro~FLAIR MRI: wide side ventricles with a bright rim of fluid (arrows). The cause here was a swollen cerebellum, not an aneurysm.'], ['Where the drain sits', 'fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.']], d: '**How bad is it? Hunt and Hess:** 1 mild headache. 2 severe headache, stiff neck, at most a cranial nerve palsy. 3 drowsy or confused, mild deficit. 4 stupor, clear weakness of one side. 5 deep coma. The first state of the patient says most about the outcome. Even so, treat early hydrocephalus first and then grade again: some wake up.', q: {q: 'Day 7 after an aneurysm was coiled. New weakness of the right arm, CT shows no new blood. What is the likely cause?', o: ['Vasospasm with ischaemia', 'A second bleed', 'Migraine aura', 'Meningitis'], a: 'Vasospasm with ischaemia', w: 'Day 4 to 14 is the time of vasospasm. Raise the pressure and image the arteries.'}},
   {h: 'Bleeding into the brain: the place tells the cause', v: {f: 'ich', cap: 'CT: deep haemorrhage in the left basal ganglia, the typical place for high blood pressure.'}, p: `High blood pressure damages the small deep arteries. They harden and form tiny **Charcot-Bouchard** aneurysms. When one bursts, blood fills the **brain**, not the cisterns.

| Place | Usual cause |
| [[Basal ganglia::fig:ich~Left basal ganglia.]], thalamus, pons, cerebellum | **High blood pressure** |
| [[Lobar, old patient::fig:dm-caacss~Surface blood (a), later lobar bleed (b).]], normal pressure | **Amyloid angiopathy** |
| Lobar, young patient | AVM, cavernoma, drugs |
| Both sides near the midline at the top | Clot in the sagittal sinus |
| Odd place, much oedema | [[Tumour that bled::fig:tu-melmet~Two melanoma metastases with blood (arrows).]] |

**Signs:** sudden deficit, then headache, vomiting and falling GCS over minutes to hours.

- **Cerebellum:** headache at the back, vomiting, **cannot stand**. Soon a surgical emergency.
- **Pons:** deep coma early, pinpoint pupils.

Young, lobar, or no high blood pressure: **CT angiogram**, and an MRI later.`, b: ['[[Deep::fig:ich~CT: deep haemorrhage in the left basal ganglia, the typical place for high blood pressure.]]: **high blood pressure**, Charcot-Bouchard.', '[[Lobar in an old person::fig:dm-caacss~Amyloid angiopathy. a: old blood along the surface (circles) and small bleeds (arrowheads). b: one year later, a large lobar haemorrhage (arrows).]]: **amyloid angiopathy**.', 'Lobar in a young person: **look for AVM or cavernoma**.', 'Vomits and cannot stand: **cerebellum**. Call the surgeon.'], see: [['Deep haemorrhage', 'fig:ich~CT: deep haemorrhage in the left basal ganglia, the typical place for high blood pressure.'], ['Amyloid: lobar bleed', 'fig:dm-caacss~Amyloid angiopathy. a: old blood along the surface (circles) and small bleeds (arrowheads). b: one year later, a large lobar haemorrhage (arrows).'], ['Tumour that bled', 'fig:tu-melmet~Plain CT: two melanoma metastases with blood in them (arrows).']]},
   {h: 'Brain haemorrhage: the first hour', v: {f: 'ich-grow', cap: 'The same patient: 118 mL on arrival (A), 160 mL three hours later (D). C: contrast leaks into the clot (arrow).'}, p: `Up to a third **grow** in the first hours. Growth is what you can stop.

1. **ABC**, glucose, CT. Volume in mL: length times width times height in cm, divided by 2.
2. **Blood pressure:** systolic 140 to 220: bring it smoothly to **130 to 140** within an hour, **not under 130**. Above 220: more slowly.
3. **Reverse blood thinners.** Warfarin: PCC and vitamin K. Dabigatran: idarucizumab. Factor Xa drugs: PCC.
4. **Stroke unit** or intensive care, normal temperature and sugar.
5. **Surgeon.** Cerebellum with worsening, pressure on the brainstem, hydrocephalus, or 15 mL and more: **remove the clot**. Blood in the ventricles with wide ventricles: [[EVD::fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.]]. Lobar clot of 30 to 80 mL: early keyhole removal helps selected patients (trial of 2024, guideline of 2026).

No platelets for aspirin alone without surgery. No steroids.

! No final outlook on day one. Give full care for at least the first two days. Early pessimism makes itself true.`, b: ['[[It grows::fig:ich-grow~The same patient: 118 mL on arrival (A), 160 mL three hours later (D). C: contrast leaks into the clot (arrow).]]: 118, then 160 mL in three hours.', 'Systolic to **130 to 140**, not under 130.', 'Reverse: **PCC and vitamin K** for warfarin.', 'Cerebellum and worse: **surgeon**. Wide ventricles: [[drain::fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.]].'], see: [['The clot grows', 'fig:ich-grow~The same patient: 118 mL on arrival (A), 160 mL three hours later (D). C: contrast leaks into the clot (arrow).'], ['Signs that it will grow', 'fig:ich-signs~CT signs that a haemorrhage may grow (arrows). A is the spot sign.'], ['The drain', 'fig:tb-icp-sensors~A drawing from a paper. Blue line: drain in the ventricle.']], q: {q: 'A man has a bleed in the basal ganglia. Blood pressure is 205/110. What is the goal for the systolic pressure?', o: ['130 to 140 mmHg', '100 to 110 mmHg', '170 to 180 mmHg', 'No treatment'], a: '130 to 140 mmHg', w: 'Bring it down smoothly within an hour. Stop at 130. Exam keys say about 140.'}},
   {h: 'AVM, cavernoma, moyamoya', v: {f: 'tb-dai-swi2', cap: 'SWI after trauma. Old blood makes black dots that look larger than they are. Cavernomas show the same effect on SWI.'}, p: `| | AVM | Cavernoma |
| What | Arteries run **straight into veins** through a tangle, no capillaries | A berry of wide thin vessels, **low pressure** |
| Shows by | Bleeding, seizures, age 20 to 40 | Seizures, small bleeds, or by chance |
| Scan | Dark vessels on MRI, early veins on **catheter angiogram** | **Popcorn with a dark rim** on T2, [[black on SWI::fig:tb-dai-swi2~SWI after trauma. Old blood makes black dots that look larger than they are. Cavernomas show the same effect.]]. The angiogram is **normal** |
| Bleeds | About 2 in 100 a year, 4 to 5 once it has bled | Within 5 years: 4% if outside the brainstem and never bled; 31% if in the brainstem and it has bled |
| Treat | Surgery, radiosurgery, embolisation | Watch. Remove if it bleeds again or causes seizures, and can be reached |

**AVM not yet burst:** in the ARUBA trial, treatment did worse than care with drugs alone over about 3 years. So a team decides with the patient. Small size, a quiet place and surface veins make surgery safer (**Spetzler-Martin**).

**Several cavernomas:** think of a family gene (CCM1 to 3).

**Moyamoya:** the [[end of the internal carotid::fig:os-willis~The circle of Willis.]] closes slowly on both sides. New thin vessels look like a **puff of smoke**. Children have TIAs and strokes, often when they breathe fast or cry. Adults also bleed. Treatment: **bypass surgery**.

No open picture of these three is on this site. The real scans are in the questions below.`, b: ['Cavernoma: **popcorn** on T2, [[black and large on SWI::fig:tb-dai-swi2~SWI after trauma. Old blood makes black dots that look larger than they are. Cavernomas show the same effect.]], normal angiogram.', 'AVM: artery [[straight into a vein::fig:sc-avf-dsa~Catheter angiogram of a fistula on the cord (arrow), not of the brain: artery straight into a vein. An AVM works in the same way.]]. Young, bleed or seizure.', 'AVM not burst: **treat or watch** is a team decision.', 'Moyamoya: [[end of the carotid::fig:os-willis~Drawing of the circle of Willis, seen from below. Aneurysms sit where the arteries branch.]] closes, **puff of smoke**, bypass.'], see: [['Old blood on SWI', 'fig:tb-dai-swi2~SWI after trauma. Old blood makes black dots that look larger than they are. Cavernomas show the same effect.'], ['Artery straight into a vein', 'fig:sc-avf-dsa~Catheter angiogram of a fistula on the cord (arrow), not of the brain: artery straight into a vein. An AVM works in the same way.'], ['Where moyamoya narrows', 'fig:os-willis~Drawing of the circle of Willis, seen from below. Aneurysms sit where the arteries branch.']]},
   {h: 'What the exams ask', v: {f: 'sah', cap: 'The most asked picture of this lecture: white blood where the CSF should be dark.'}, p: `| The story says | The answer is |
| Worst headache of my life | Subarachnoid haemorrhage |
| First test | CT **without** contrast |
| Most common cause, no trauma | Ruptured berry aneurysm |
| CSF: many red cells, no white cells | Ruptured aneurysm |
| Blood over the convexities | Trauma |
| Blow to the side of the neck | Vertebral artery |
| Charcot-Bouchard | Haemorrhage in the brain |
| Basal ganglia, 200 systolic | Lower to about 140 |
| Cannot stand, 224/118 | Bright area in the cerebellum |
| Old, normal pressure, lobar | Amyloid angiopathy |
| Popcorn, dark rim | Cavernoma; best sequence SWI |
| Gold standard for vessels | Catheter angiogram |
| Terminal carotid closes | Moyamoya |
| Blood in ventricles, drowsy | EVD |

Commonest trap: blood **round** the brain (aneurysm) or blood **in** the brain (pressure). Look first where the white is.`, b: ['Blood [[round the brain::fig:sah~CT without contrast. A: blood in front of the brainstem (arrow). B: from the side, blood in the third and fourth ventricles (arrows).]]: aneurysm.', 'Blood [[in the brain::fig:ich~CT: deep haemorrhage in the left basal ganglia, the typical place for high blood pressure.]]: high blood pressure.', 'Popcorn with a dark rim: **cavernoma, SWI**.', 'Gold standard: [[catheter angiogram::fig:spasm~Catheter angiogram. An aneurysm (A, in the circle; B in 3D) and later a narrow artery from vasospasm (C, arrow).]].'], see: [['Round the brain', 'fig:sah~CT without contrast. A: blood in front of the brainstem (arrow). B: from the side, blood in the third and fourth ventricles (arrows).'], ['In the brain', 'fig:ich~CT: deep haemorrhage in the left basal ganglia, the typical place for high blood pressure.'], ['A case: thunderclap', 'lab.html#headache/cases/gym']]}],
  k: ['Worst pain within a minute: CT now, and a lumbar puncture if it is late and negative.', 'Close the aneurysm within 24 hours. Nimodipine for 21 days.', 'Vasospasm comes on day 4 to 14, hydrocephalus earlier.', 'Deep bleed: pressure. Lobar in the old: amyloid. Lobar in the young: look for a malformation.', 'Brain haemorrhage: systolic to 130 to 140, reverse, and the surgeon for the cerebellum.'],
  x: [{q: 'A woman of 49 has the worst headache of her life in seconds. She is awake with a stiff neck. Which test first?', o: ['CT without contrast', 'Lumbar puncture', 'MRI with contrast', 'Catheter angiogram'], a: 'CT without contrast', w: 'It shows fresh blood within minutes. The vessels come next.'}, {q: 'A man of 57 stopped his tablets. Sudden headache at the back, vomiting, he falls to the right. 224/118. Where is the blood?', o: ['Right cerebellum', 'Left cerebellum', 'Right frontal lobe', 'Left thalamus'], a: 'Right cerebellum', w: 'Cerebellar signs are on the same side. Call neurosurgery early.'}, {q: 'A man of 34 has a first seizure. T2 MRI: a popcorn centre with a dark rim. The catheter angiogram is normal. What is it?', o: ['Cavernoma', 'AVM', 'Berry aneurysm', 'Moyamoya disease'], a: 'Cavernoma', w: 'Blood flows slowly through it, so the angiogram does not show it. SWI finds more of them.'}],
  r: [['Hoh et al. Aneurysmal subarachnoid haemorrhage: AHA/ASA guideline. Stroke 2023', 'https://doi.org/10.1161/STR.0000000000000436'], ['Ziai et al. Intracerebral haemorrhage: AHA/ASA guideline. Stroke 2026', 'https://professional.heart.org/en/science-news/-/media/8F84B030E42A48F5A56370793520727F.ashx'], ['Pradilla et al. Early keyhole removal of brain haemorrhage (ENRICH). N Engl J Med 2024', 'https://doi.org/10.1056/NEJMoa2308440'], ['Horne et al. Clinical course of untreated cavernous malformations. Lancet Neurol 2016', 'https://doi.org/10.1016/S1474-4422(15)00303-8'], ['Mohr et al. Unruptured brain AVMs (ARUBA). Lancet 2014', 'https://doi.org/10.1016/S0140-6736(13)62302-8']]}]},
{n: 'CNS pathology', d: 'What the tissue looks like, and why.', l: [
 {t: 'Pathology: injury and bleeding', m: 19, g: ['Name each bleed by its layer, its vessel and its shape', 'Separate contusion, torn axons and concussion under the microscope and at the bedside', 'Explain red neurons, oedema, herniation and the types of hydrocephalus'], full: [['Head injury course, 8 lectures', 'course.html#trauma'], ['Brain haemorrhage', 'course.html#stroke/8'], ['Ventricles and CSF', 'course.html#anat/11']],
  s: [
   {h: 'From the scalp to the brain', v: {f: 'tb-scalp-sdh', cap: 'CT after a fall. Arrowhead: swollen scalp on the left. Arrow: a thin acute subdural under the bone. Each layer can hold its own bleed.'}, p: `Every bleed gets its name from the layer where it lies. The layers from outside to inside:

**skin, connective tissue, galea aponeurosis, loose tissue, periosteum, bone, dura, arachnoid, subarachnoid space, pia, brain.** The first letters of the scalp layers spell SCALP.

**Three scalp swellings of the newborn:**

| Swelling | Where | Crosses sutures? |
| **Caput succedaneum** | Above the galea | Yes, and the midline |
| **Subgaleal haematoma** | Between galea and periosteum | Yes |
| **Cephalohaematoma** | Under the periosteum | **No** |

- Caput: oedema, because the cervix presses on the head. Harmless.
- Subgaleal: vacuum or forceps tear the **emissary veins**. The space is large, so a baby can lose a dangerous amount of blood.
- Cephalohaematoma: the periosteum is fixed at the sutures, so the blood stops there.`, b: ['Swollen scalp outside, [[thin subdural::fig:tb-scalp-sdh~Arrowhead: swollen scalp on the left. Arrow: a thin acute subdural under the bone.]] inside: read the layers in order.', 'Caput: **above the galea**, crosses the midline, harmless.', 'Subgaleal: vacuum delivery, **emissary veins**, dangerous blood loss.', 'Cephalohaematoma: under the periosteum, **stops at the suture**.'], see: [['Layers on CT', 'fig:tb-scalp-sdh~Arrowhead: swollen scalp on the left. Arrow: a thin acute subdural under the bone.'], ['The meninges', 'course.html#anat/11']], q: {q: 'A newborn has a firm swelling over one parietal bone. It ends exactly at the suture. Where is the blood?', o: ['Under the periosteum', 'Above the galea', 'Under the galea', 'Under the dura'], a: 'Under the periosteum', w: 'The periosteum is fixed at the sutures. This is a cephalohaematoma.'}},
   {h: 'Epidural haematoma: the lens', v: {lab: 'trauma/ct/ct434', s: 16, show: 1, cap: 'A large right epidural haematoma: a bright lens with sharp edges between bone and dura.'}, p: `Also called **extradural**. The blood lies between bone and dura.

- **Cause:** a blow to the side of the head. The thin temporal bone breaks and tears the [[middle meningeal artery::fig:tb-mma-groove~Inside of a skull in 3D CT. Dots: grooves of the middle meningeal artery.]].
- **Shape:** arterial blood peels the dura off the bone. The dura holds at the sutures, so the clot bulges inwards: **biconvex**, bright, sharp.
- **Autopsy:** you see the clot **before** the dura is opened.

**Lucid interval.** The first loss of consciousness is **concussion**. The patient wakes up and talks. The second one is **compression** by the growing clot.

Many patients do not have this story. Watch them all.`, b: ['[[Lens with sharp edges::lab.html#trauma/ct/ct434/16/0/1]]: the dura holds at the sutures.', 'Broken temporal bone, torn artery: see its [[grooves in the skull::fig:tb-mma-groove~Inside of a skull in 3D CT. Dots: grooves of the middle meningeal artery.]].', 'First coma: concussion. Second coma: **compression**.', 'At operation or autopsy the clot lies [[on top of the dura::fig:tb-edh-op~Operation. a: the bone is open. b: the clot lies on the dura.]].'], see: [['Epidural on CT', 'lab.html#trauma/ct/ct434/16/0/1'], ['Fracture beside the clot', 'fig:tb-fx-edh~A: epidural in the right temporal region. B: bone window with the fracture at the same place (arrow).'], ['Artery grooves in the skull', 'fig:tb-mma-groove~Inside of a skull in 3D CT. Dots: grooves of the middle meningeal artery.'], ['The clot at operation', 'fig:tb-edh-op~Operation. a: the bone is open. b: the clot lies on the dura.']], q: {q: 'A boy is hit on the temple, wakes up, talks for two hours, then becomes unconscious. What explains the second coma?', o: ['A growing arterial clot', 'The first concussion', 'Torn bridging veins', 'Torn axons'], a: 'A growing arterial clot', w: 'This is the lucid interval of an epidural haematoma from the middle meningeal artery.'}},
   {h: 'Subdural haematoma: the crescent', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'A thick right acute subdural along the whole hemisphere, with severe shift to the left.'}, p: `The blood lies between dura and arachnoid. The source is the **bridging veins**, which run from the cortex to the venous sinus. They tear when the head suddenly changes speed.

- **Shape:** nothing stops the blood at the sutures, so it spreads as a **crescent**. It does not cross the falx.
- **At risk:** old people, alcohol, anticoagulants. A [[shrunken brain::fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.]] stretches the veins, so a small knock is enough. It can even bleed without trauma.
- **Shaken baby:** the same veins tear. Think of abuse.

| | Acute | Chronic |
| Time | Within 72 hours | Weeks |
| CT | [[White::lab.html#trauma/ct/ct61/15/0/1]] | [[Mostly dark::lab.html#trauma/ct/ct155/10/0/1]] |
| Story | Severe injury, coma | Small or forgotten knock, confusion, weak side, alertness that changes |

**Your exam key** for a crescent with midline shift says decompressive craniectomy. **Guidelines today** say: remove the clot at once if it is thicker than 10 mm or the shift is over 5 mm. Whether the bone is put back depends on the swelling.`, b: ['**Bridging veins** tear when the head stops suddenly.', '[[Crescent::lab.html#trauma/ct/ct61/15/0/1]]: crosses sutures, not the falx.', 'A [[shrunken brain::fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.]] stretches the veins: old age, alcohol.', 'Weeks after a small knock, confused, weak on one side: [[chronic subdural::lab.html#trauma/ct/ct155/10/0/1]].'], see: [['Acute subdural on CT', 'lab.html#trauma/ct/ct61/15/0/1'], ['Chronic subdural on CT', 'lab.html#trauma/ct/ct155/10/0/1'], ['New blood on old', 'fig:tb-sdh-aoc~Left subdural (arrows), 16 mm thick, with a brighter layer at the back: new blood on old.'], ['The shrunken brain', 'fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.']], q: {q: 'A man of 58 who drinks heavily has been confused for two weeks, with changing alertness and a weak left arm. Most likely?', o: ['Chronic subdural haematoma', 'Acute epidural haematoma', 'Ruptured berry aneurysm', 'Diffuse axonal injury'], a: 'Chronic subdural haematoma', w: 'Atrophy, falls and poor clotting come together in alcohol use. The injury is often forgotten.'}},
   {h: 'Blood in the cisterns, blood in the brain', v: {f: 'ha-sah', cap: 'CT without contrast. White blood in the cisterns at the base (A) and in the fissures between the lobes (B): subarachnoid haemorrhage.'}, p: `**Subarachnoid haemorrhage** has two families.

| | Aneurysm | Trauma |
| Where | [[Basal cisterns::fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures between the lobes (B).]] | [[Sulci and fissures near the injury::lab.html#trauma/ct/ct402/11/0/1]] |
| Story | Worst headache in seconds | Accident first |

Without trauma the usual cause is a burst **berry (saccular) aneurysm** of the [[circle of Willis::fig:os-willis~Arteries at the base of the brain. Berry aneurysms sit at the branching points.]]. High blood pressure, atherosclerosis and an asymmetric circle go with it. The CSF is bloody.

A blow to the **side of the neck** can tear a **vertebral artery**: thick blood at the base.

**Bleeding inside the brain.** Long high blood pressure weakens small deep arteries. Tiny **Charcot-Bouchard** aneurysms form and burst in the [[putamen::fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.]], thalamus, pons or cerebellum. A pontine bleed brings early deep coma. A bleed in a lobe of an old person without high blood pressure suggests **amyloid angiopathy**.`, b: ['Worst headache in seconds, [[blood in the cisterns::fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures between the lobes (B).]]: berry aneurysm.', 'Blood only [[near the injury::lab.html#trauma/ct/ct402/11/0/1]]: trauma.', 'High blood pressure, sudden weak side: [[bleed in the putamen::fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.]].', 'Berry: surface. **Charcot-Bouchard**: deep in the brain.'], see: [['Blood in the cisterns', 'fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures between the lobes (B).'], ['Scroll through a full CT', 'lab.html#trauma/ct/ct378/8/0/1'], ['Trauma: Sylvian blood', 'fig:tb-tsah~A girl of 12 after trauma: white blood in the right Sylvian fissure and along the tentorium.'], ['Deep bleed on CT', 'fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.'], ['Circle of Willis', 'fig:os-willis~Arteries at the base of the brain. Berry aneurysms sit at the branching points.']], q: {q: 'A man of 50 with untreated blood pressure of 190/110 suddenly cannot speak or move his right side. What burst?', o: ['A Charcot-Bouchard aneurysm', 'A berry aneurysm', 'A bridging vein', 'The middle meningeal artery'], a: 'A Charcot-Bouchard aneurysm', w: 'These tiny aneurysms lie on deep arteries. They bleed into the brain, mostly the putamen.'}},
   {h: 'Bruises, torn axons, concussion', v: {lab: 'trauma/ct/ct402', s: 14, show: 1, cap: 'Contusions in the left frontal lobe. Scroll down to slice 8: the scalp is swollen at the back on the right. This is the contrecoup pattern.'}, p: `**Primary injury** happens at the impact. **Secondary injury** comes later: swelling, low oxygen, low blood pressure, infection, herniation.

| | Contusion | Diffuse axonal injury |
| Force | Blow | Shearing when the head turns or stops |
| Place | **Crests of the gyri**, sulci spared | Deep white matter, [[corpus callosum::fig:tb-dai-swi2~SWI: many dark spots at the border of grey and white matter and a large one in the corpus callosum.]], brainstem |
| Look | Bleeding cortex | The brain may look **normal** to the eye |
| Microscope | Dead, bloody cortex | [[Swollen axons::fig:tb-axon-app~Tissue stained for a protein that piles up in damaged axons. Arrows: swollen axons.]], "retraction balls" |
| Patient | Depends on place | **Coma from the first second** |

**Coup** is the bruise under the blow: more with **acceleration**, when a resting head is hit. **Contrecoup** is on the opposite side: more with **deceleration**, when a moving head stops. A fall on the occiput can bruise the occipital lobe, [[the frontal lobes::fig:tb-contusion~CT after trauma: bleeding contusions in both frontal lobes, with a dark rim of swelling.]], or both.

**Concussion** is the mild end: short loss of function, normal CT. Consciousness is often not lost.

**Chronic traumatic encephalopathy** follows years of blows in boxers or wrestlers: memory, mood, dementia. [[Tau lies deep in the sulci::fig:tb-cte~Brain of a former street boxer. Brown tau protein lies deep in the sulci (stars) and round a vessel (V).]], the opposite of a contusion.`, b: ['Scalp swollen [[at the back::lab.html#trauma/ct/ct402/7/0/1]], bruise [[at the front::lab.html#trauma/ct/ct402/14/0/1]]: **contrecoup**.', 'Contusion: the **crest** of the gyrus is hit, the sulcus is spared.', 'Coma from the first second, calm CT: [[torn axons on SWI::fig:tb-dai-swi~SWI: black dots of blood in the hemispheres (A) and in the brainstem (B).]].', 'Microscope: [[swollen axons::fig:tb-axon-app~Tissue stained for a protein that piles up in damaged axons. Arrows: swollen axons.]], the retraction balls.', 'Old boxer with failing memory: [[tau deep in the sulci::fig:tb-cte~Brain of a former street boxer. Brown tau protein lies deep in the sulci (stars) and round a vessel (V).]].'], see: [['Contrecoup: the bruise', 'lab.html#trauma/ct/ct402/14/0/1'], ['Contrecoup: the blow', 'lab.html#trauma/ct/ct402/7/0/1'], ['Both frontal lobes', 'fig:tb-contusion~CT after trauma: bleeding contusions in both frontal lobes, with a dark rim of swelling.'], ['Torn axons on SWI', 'fig:tb-dai-swi~SWI: black dots of blood in the hemispheres (A) and in the brainstem (B).'], ['Swollen axons, microscope', 'fig:tb-axon-app~Tissue stained for a protein that piles up in damaged axons. Arrows: swollen axons.'], ['Brain of a boxer', 'fig:tb-cte~Brain of a former street boxer. Brown tau protein lies deep in the sulci (stars) and round a vessel (V).']], d: '**Broken skull base:** [[bruises round both eyes::fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.]] (raccoon eyes) or behind the ear (Battle sign). **Spine:** flexion and extension injury. In adults a neck fracture is most common at C5 to C7, in young children higher up.'},
   {h: 'No oxygen: red neurons and oedema', v: {f: 'tb-slit', cap: 'CT after a cardiac arrest: no sulci and no visible ventricle (A), basal cisterns gone (B). The whole brain is swollen.'}, p: `Neurons need oxygen and glucose every minute. After a cardiac arrest the first to die are the large cells of the [[hippocampus::anat.html#body/deep/dp:hippocampus_L]] (CA1), the **Purkinje cells** of the cerebellum and the large pyramidal cells of the cortex. At low pressure the border zones between the big arteries suffer.

**What the microscope shows after an infarct**

| Time | Finding |
| 12 to 24 hours | **Red neurons**: shrunken, pink cytoplasm, dark nucleus |
| 1 to 2 days | Neutrophils |
| From day 2 or 3, for weeks | Macrophages clear the dead, liquefied tissue |
| Later | A cavity with gliosis round it |

Most infarcts come from a clot that travelled, for example from a [[carotid plaque::course.html#stroke/9]] or the heart.

**Three kinds of oedema**

| Kind | Mechanism | Example |
| Vasogenic | Leaking vessels, white matter | Tumour, abscess |
| Cytotoxic | The cells swell, no energy | Early infarct |
| Interstitial | CSF pushed through the ventricle wall | Hydrocephalus |`, b: ['Cardiac arrest, dies two days later: look for **red neurons**.', 'First to die: the [[hippocampus::anat.html#body/deep/dp:hippocampus_L]] and the Purkinje cells.', 'Infarct: red neurons, neutrophils, macrophages, then a cavity.', 'The [[whole brain swells::fig:tb-slit~After a cardiac arrest: no sulci and no visible ventricle (A), basal cisterns gone (B).]]: sulci and cisterns disappear.'], see: [['Swollen brain on CT', 'fig:tb-slit~After a cardiac arrest: no sulci and no visible ventricle (A), basal cisterns gone (B).'], ['Before and after', 'fig:tb-oedema~The same person before (A) and after (B) severe brain swelling.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L'], ['Real stroke on MRI', 'scan:lmca']], q: {q: 'A man is resuscitated after a cardiac arrest and dies two days later. What does the hippocampus show?', o: ['Shrunken pink neurons', 'Swollen torn axons', 'Tau tangles', 'Lewy bodies'], a: 'Shrunken pink neurons', w: 'Red neurons appear 12 to 24 hours after lack of oxygen. Torn axons belong to trauma.'}},
   {h: 'Herniation and hydrocephalus', v: {f: 'tb-herniation', cap: 'Left subdural (dashed line). The midline has moved to the right (arrow) and the temporal lobe is pushed inwards.'}, p: `The skull cannot stretch. A growing mass pushes the brain through the nearest opening.

| Herniation | What moves | What is crushed |
| **Subfalcine** | Cingulate gyrus under the falx | **Pericallosal artery** (ACA): weak leg |
| **Uncal** | Uncus over the tentorium | [[Third nerve::fig:tb-blown-pupil~After a head injury: drooping right lid (a), wide right pupil (b), normal left pupil (c).]], posterior cerebral artery |
| **Tonsillar** | Tonsils into the foramen magnum | Medulla: breathing stops |

Downward pressure can tear small vessels in the brainstem: [[Duret haemorrhage::fig:tb-duret~Before (A) and after (B) removal of an epidural: a new bleed in the brainstem.]].

**Hydrocephalus** means too much CSF in the ventricles.

| Type | Problem | Pressure |
| **Non-communicating** | Block **inside** the ventricles: [[aqueduct::fig:sl-aqueduct~MRI from the side, four adults. Arrows: the aqueduct is narrow or closed. The ventricles above it are wide.]], foramen, tumour | High |
| **Communicating** | Poor absorption after meningitis or bleeding; rarely too much CSF | High |
| **Ex vacuo** | The brain [[shrank::fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.]], CSF fills the gap | **Not raised** |`, b: ['[[Midline shift::fig:tb-herniation~Left subdural (dashed line), shift to the right (arrow) and herniation of the temporal lobe.]] means subfalcine herniation: watch the **ACA**.', 'Uncal: [[wide pupil::fig:tb-blown-pupil~After a head injury: drooping right lid (a), wide right pupil (b), normal left pupil (c).]] on the side of the clot.', 'Tonsillar: the medulla is crushed, **breathing stops**.', 'Block inside: [[aqueduct stenosis::fig:sl-aqueduct~MRI from the side, four adults. Arrows: the aqueduct is narrow or closed. The ventricles above it are wide.]]. Large above, normal below.', 'Ex vacuo: [[the brain shrank::fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.]]. The pressure is not raised.'], see: [['Shift on CT', 'fig:tb-herniation~Left subdural (dashed line), shift to the right (arrow) and herniation of the temporal lobe.'], ['The wide pupil', 'fig:tb-blown-pupil~After a head injury: drooping right lid (a), wide right pupil (b), normal left pupil (c).'], ['Bleed in the brainstem', 'fig:tb-duret~Before (A) and after (B) removal of an epidural: a new bleed in the brainstem.'], ['Blocked aqueduct', 'fig:sl-aqueduct~MRI from the side, four adults. Arrows: the aqueduct is narrow or closed. The ventricles above it are wide.'], ['Shrunken brain', 'fig:tb-ct-atrophy~Wide sulci and wide ventricles from atrophy.'], ['Ventricles in 3D', 'anat.html#body/vent/vt:Third Ventricle']], q: {q: 'Which hydrocephalus does not raise the pressure in the head?', o: ['From cerebral atrophy', 'From aqueduct stenosis', 'After meningitis', 'From a tumour of the fourth ventricle'], a: 'From cerebral atrophy', w: 'Ex vacuo: CSF only fills the space that the lost tissue left.'}},
   {h: 'What the exams ask', v: {lab: 'trauma/ct/ct434', s: 16, show: 1, cap: 'The lens of an epidural haematoma. The shape alone names the layer and the vessel.'}, p: `| The story says | The answer is |
| Knocked out, wakes, coma again | Epidural, **middle meningeal artery** |
| Clot on top of the dura at autopsy | Epidural |
| Old or alcoholic, weeks, weak side | Chronic subdural, **bridging veins** |
| Worst headache, blood in the cisterns | Ruptured **berry** aneurysm |
| High blood pressure, sudden weak side | Putamen, **Charcot-Bouchard** |
| Crests of the gyri, sulci spared | Contusion |
| Coma at once, nothing to see with the eye | Diffuse axonal injury, **retraction balls** |
| Cardiac arrest, died after 2 days | **Red neurons** |
| Retired boxer, memory and mood | Chronic traumatic encephalopathy |
| Pericallosal artery pressed | **Subfalcine** herniation |
| Raccoon eyes, Battle sign | Skull base fracture |
| Blow to the side of the neck, blood at the base | Vertebral artery |

The commonest trap: "motorcycle crash, unconscious, blood in the **basal cisterns**". The answer is still subarachnoid haemorrhage. In real life ask if an aneurysm burst **before** the crash.`, b: ['[[Lens::lab.html#trauma/ct/ct434/16/0/1]], artery. **Crescent**, vein. **Cisterns**, aneurysm.', 'Crest of the gyrus: [[contusion::lab.html#trauma/ct/ct28/5/0/1]]. Normal brain in coma: torn axons.', '**Red neurons** mean no oxygen. **Retraction balls** mean trauma.', '[[Blood in the basal cisterns::lab.html#trauma/ct/ct378/8/0/1]] after a crash: did an aneurysm burst first?'], see: [['Lens', 'lab.html#trauma/ct/ct434/16/0/1'], ['Crescent', 'lab.html#trauma/ct/ct61/15/0/1'], ['Cisterns', 'lab.html#trauma/ct/ct378/8/0/1'], ['Bruise', 'lab.html#trauma/ct/ct28/5/0/1'], ['Practice cases', 'lab.html#trauma/cases/c1']]}],
  k: ['The layer gives the name, the vessel and the shape of the bleed.', 'Epidural: artery, lens. Subdural: bridging veins, crescent. Berry: cisterns. Charcot-Bouchard: deep brain.', 'Contusion hits the crests. Torn axons give coma with a calm CT.', 'Red neurons appear 12 to 24 hours after lack of oxygen.', 'Hydrocephalus ex vacuo fills a gap. It does not press.'],
  x: [{q: 'After a crash a woman of 22 is in coma from the first second. CT shows no clot and no shift. What would the microscope show?', o: ['Swollen ends of torn axons', 'Lens-shaped clot on the dura', 'Tau in the depths of sulci', 'Clusters of neutrophils'], a: 'Swollen ends of torn axons', w: 'This is diffuse axonal injury. The swellings are called retraction balls.'}, {q: 'A large right subdural pushes the cingulate gyrus under the falx. Next day the left leg is weak. Which artery was pressed?', o: ['Pericallosal artery', 'Basilar artery', 'Middle meningeal artery', 'Posterior cerebral artery'], a: 'Pericallosal artery', w: 'It is the distal anterior cerebral artery. It supplies the leg area.'}, {q: 'A baby born by vacuum has a soft swelling over the whole scalp that crosses the sutures, and he is pale. Where is the blood?', o: ['Between galea and periosteum', 'Under the periosteum', 'Between bone and dura', 'Above the galea'], a: 'Between galea and periosteum', w: 'Subgaleal haematoma from torn emissary veins. The pallor warns of serious blood loss.'}],
  r: [['Carney et al. Guidelines for severe traumatic brain injury, 4th edition. Neurosurgery 2017', 'https://doi.org/10.1227/NEU.0000000000001432'], ['Santurro et al. Diffuse axonal injury. Int J Mol Sci 2025', 'https://doi.org/10.3390/ijms26167808'], ['Lee et al. Subgaleal hemorrhage in newborn. Korean J Pediatr 2018', 'https://doi.org/10.3345/kjp.2018.06800'], ['Histology of trauma, haemorrhage and lack of oxygen: a review. PMC6490582', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6490582']]},
 {t: 'Pathology: infection, MS, degeneration', m: 19, g: ['Recognise each type of meningitis from CSF and tissue', 'Describe an active and an inactive MS plaque', 'Match each degenerative disease with its protein, its place and its signs'], full: [['CNS infection course', 'course.html#infect'], ['What MS is', 'course.html#ms/1'], ['Alzheimer disease', 'course.html#dementia/3']],
  s: [
   {h: 'How germs reach the brain', v: {f: 'in-otogenic', cap: 'Abscess in the right temporal lobe, above an infected ear: bright on diffusion (A), dark on ADC (B), oedema on FLAIR (C).'}, p: `There are four roads:

1. **Blood.** The most common one.
2. **From next door:** [[ear and mastoid::fig:in-mastoid~CT of the skull: the left mastoid air cells (arrow) are filled.]], sinus, tooth.
3. **Directly:** open injury, or an operation.
4. **Along nerves:** rabies, herpes viruses.

**Rabies** climbs up the peripheral nerve from the bite. In the brain it makes **Negri bodies**: pink inclusions in the cytoplasm, best seen in the **Purkinje cells** of the cerebellum and in the hippocampus.

| Infection | Where the pus is |
| Epidural abscess | Between bone and dura |
| [[Subdural empyema::fig:in-empyema~Diffusion (A): a bright strip of pus over the left hemisphere (arrow). FLAIR (B): the whole collection. It followed surgery.]] | Under the dura |
| Meningitis | In the [[subarachnoid space::fig:os-men~The layers around the brain. Meningitis lies in the arachnoid, the pia and the space between them.]] |
| [[Brain abscess::fig:in-otogenic~Abscess above an infected right ear: bright on diffusion (A), dark on ADC (B), oedema on FLAIR (C).]] | In the brain, with a wall |

Epidural abscess and subdural empyema mostly come from a **sinus or ear**. Picture: fever, headache, stiff neck, a focal sign. Treatment: **drain it now**, with antibiotics. Most patients can then recover.`, b: ['Most germs come by **blood**. Ears and sinuses are next door: [[abscess above an ear::fig:in-otogenic~Abscess above an infected right ear: bright on diffusion (A), dark on ADC (B), oedema on FLAIR (C).]].', 'Rabies climbs along the **nerve**: Negri bodies in Purkinje cells.', 'Boy with sinusitis, fever, weak arm: [[pus under the dura::fig:in-empyema~Diffusion (A): a bright strip of pus over the left hemisphere (arrow). FLAIR (B): the whole collection. It followed surgery.]]. Drain it.'], see: [['Abscess above the ear', 'fig:in-otogenic~Abscess above an infected right ear: bright on diffusion (A), dark on ADC (B), oedema on FLAIR (C).'], ['Subdural pus on MRI', 'fig:in-empyema~Diffusion (A): a bright strip of pus over the left hemisphere (arrow). FLAIR (B): the whole collection. It followed surgery.'], ['Filled mastoid on CT', 'fig:in-mastoid~CT of the skull: the left mastoid air cells (arrow) are filled.'], ['The layers', 'fig:os-men~The layers around the brain. Meningitis lies in the arachnoid, the pia and the space between them.']], q: {q: 'A boy dies of encephalitis six weeks after a dog bite. Where do you look for the typical inclusions?', o: ['Purkinje cells', 'Substantia nigra', 'Caudate nucleus', 'Choroid plexus'], a: 'Purkinje cells', w: 'Negri bodies of rabies are found there and in the hippocampus. The virus came along the nerve.'}},
   {h: 'Meningitis: read the fluid', v: {f: 'in-csf-pus', cap: 'A lumbar puncture in pneumococcal meningitis: thick pus comes out of the needle. Normal CSF looks like water.'}, p: `| CSF | Bacterial | Viral | TB, fungal |
| Look | [[Cloudy, pus::fig:in-csf-pus~Thick pus comes out of the lumbar puncture needle: pneumococcal meningitis.]] | Clear | Clear or slightly cloudy |
| Cells | **Neutrophils** | Lymphocytes | Mononuclear or mixed |
| Protein | High | A little high | High |
| Glucose | **Very low** | **Normal** | Low |

For TB your slides say glucose is moderately low or normal. In practice it is often very low.

**Age points to the germ**

| Age | Think of |
| Newborn | **E. coli, group B streptococcus**, Listeria |
| Teenager, young adult | **Meningococcus** ([[rash::fig:in-rash~Meningococcal purpura.]]), pneumococcus |
| Older adult | **Pneumococcus, Listeria** |

**In the tissue.** Bacterial: creamy exudate over congested vessels, neutrophils fill the subarachnoid space. The veins can become inflamed and clot (**phlebitis**): haemorrhagic infarcts. Later the scarred meninges can block the CSF: **hydrocephalus**.

Viral ("aseptic", for example coxsackievirus): almost normal brain, a few lymphocytes, heals by itself.`, b: ['[[Pus from the needle::fig:in-csf-pus~Thick pus comes out of the lumbar puncture needle: pneumococcal meningitis.]], neutrophils, very low glucose: **bacterial**.', 'Lymphocytes and **normal glucose**: viral. It heals by itself.', 'Newborn: E. coli, group B strep. Young adult: [[meningococcus::fig:in-gram-csf~Gram stain of CSF: large pink neutrophils and many tiny dots in pairs between them, meningococci.]]. Old: pneumococcus, Listeria.', 'Infarcts in bacterial meningitis: **inflamed veins** clot.'], see: [['Pus in the CSF', 'fig:in-csf-pus~Thick pus comes out of the lumbar puncture needle: pneumococcal meningitis.'], ['Meningococci, Gram stain', 'fig:in-gram-csf~Gram stain of CSF: large pink neutrophils and many tiny dots in pairs between them, meningococci.'], ['Normal CSF', 'fig:in-csf-normal~Normal CSF looks like water. Clear fluid can still contain hundreds of cells.'], ['The rash', 'fig:in-rash~Meningococcal purpura.'], ['CSF trainer', 'lab.html#infect/csf/b1']], q: {q: 'A student has fever and a stiff neck. CSF: 180 lymphocytes, protein a little high, glucose normal. What will you see in the meninges?', o: ['A mild lymphocytic infiltrate', 'Sheets of neutrophils', 'Caseating granulomas', 'Yeasts with a capsule'], a: 'A mild lymphocytic infiltrate', w: 'Normal glucose with lymphocytes is viral meningitis.'}},
   {h: 'Chronic meningitis: TB, syphilis, fungi', v: {f: 'in-tb-basal', cap: 'MRI after contrast: thick white exudate round the base of the brain in TB meningitis.'}, p: `The story runs over **weeks**: headache, low fever, night sweats, nerve palsies.

**Tuberculosis.** Thick exudate at the **base** of the brain. Microscope: **granulomas** with epithelioid cells, Langhans giant cells and caseous necrosis. A single mass of this kind is a [[tuberculoma::lab.html#infect/ring/tbm]]: a ring after contrast.

**Syphilis.** Your slides call neurosyphilis a late stage, in about 1 in 10 untreated people. Today we know that it can come at **any** stage. HIV makes it more common and more aggressive.

**Fungi**

| Fungus | Microscope | Clue |
| **Cryptococcus** | Round yeast with a [[thick clear capsule::fig:in-indiaink~Cryptococcus in India ink: each yeast has a clear halo, its capsule.]] | HIV, transplant; [[soap-bubble lesions::fig:in-crypto-mri~T2 MRI in advanced HIV. Arrows: bright pockets of Cryptococcus in the basal ganglia (A) and beside the ventricles (B).]] |
| **Histoplasma** | Tiny yeasts **inside macrophages** | Disease in many organs |
| **Coccidioides** | Large **spherules full of endospores** | Deserts of the southwestern USA; meningitis at the base |

Cryptococcus is proved with the **antigen** test or India ink. The brain may show very little inflammation.`, b: ['Weeks, thick [[exudate at the base::fig:in-tb-basal~MRI after contrast: thick white exudate round the base of the brain in TB meningitis.]]: **TB**.', 'Granuloma with caseation in the brain: [[tuberculoma::lab.html#infect/ring/tbm]].', 'HIV and a [[clear capsule::fig:in-indiaink~Cryptococcus in India ink: each yeast has a clear halo, its capsule.]]: **Cryptococcus**.', 'It fills the spaces round the vessels: [[soap bubbles on MRI::fig:in-crypto-mri~T2 MRI in advanced HIV. Arrows: bright pockets of Cryptococcus in the basal ganglia (A) and beside the ventricles (B).]].', 'Spherule with endospores: Coccidioides.'], see: [['TB at the base', 'fig:in-tb-basal~MRI after contrast: thick white exudate round the base of the brain in TB meningitis.'], ['Tuberculomas', 'lab.html#infect/ring/tbm'], ['Cryptococcus, India ink', 'fig:in-indiaink~Cryptococcus in India ink: each yeast has a clear halo, its capsule.'], ['Soap bubbles on MRI', 'fig:in-crypto-mri~T2 MRI in advanced HIV. Arrows: bright pockets of Cryptococcus in the basal ganglia (A) and beside the ventricles (B).'], ['TB CSF case', 'lab.html#infect/csf/t1']]},
   {h: 'Multiple sclerosis: the plaque', v: {f: 'ms-histo', cap: 'Left: stain for myelin. The pale area has lost it. Right: immune cells crowd the edge of the same area.'}, p: `MS is an **autoimmune** disease: lesions separated in **time** and in **space**. It starts mostly between 20 and 40, in women at least twice as often. Risk gene: **HLA-DRB1*1501**.

**TH1 and TH17** T cells react against myelin and call macrophages. The cell whose product is lost is the [[oligodendrocyte::fig:os-glia~The glial cells. The oligodendrocyte makes the myelin of the brain and cord.]].

**With the eye:** grey, glassy, slightly sunken, sharp plaques in the white matter, above all [[beside the ventricles::mri:case2/pv/1]].

| | Active plaque | Inactive plaque |
| Macrophages | **Many, full of myelin** (CD68) | Few |
| Lymphocytes | **Cuffs round vessels** (CD3) | Few |
| Myelin | Breaking down | Gone |
| Astrocytes | Reactive | **Scar (gliosis)** |

Axons are fairly well kept, but over years many are lost. Large astrocytes with many small nuclei are **Creutzfeldt cells**. They are not Creutzfeldt-Jakob disease.

**Variants:** acute MS (one rapid, severe attack) and tumefactive MS (one large lesion that looks like a glioma).`, b: ['Myelin stain: [[the plaque is pale::fig:ms-histo~Left: stain for myelin. The pale area has lost it. Right: immune cells crowd the edge of the same area.]].', 'TH1 and TH17 cells attack the myelin of the [[oligodendrocyte::fig:os-glia~The glial cells. The oligodendrocyte makes the myelin of the brain and cord.]].', 'On MRI the same plaques sit [[beside the ventricles::mri:case2/pv/1]].', 'Active: **macrophages** and cuffs of lymphocytes. Inactive: **scar**.'], see: [['Plaque, myelin stain', 'fig:ms-histo~Left: stain for myelin. The pale area has lost it. Right: immune cells crowd the edge of the same area.'], ['Real plaque on MRI', 'mri:case2/pv/1'], ['Dawson fingers', 'fig:ms-dawson~Oval lesions that point away from the ventricles (arrows): Dawson fingers.'], ['Oligodendrocyte', 'fig:os-glia~The glial cells. The oligodendrocyte makes the myelin of the brain and cord.']], q: {q: 'A plaque shows many macrophages full of myelin and lymphocytes round the vessels. How do you report it?', o: ['Active plaque', 'Inactive plaque', 'Lacunar infarct', 'Neuritic plaque'], a: 'Active plaque', w: 'An inactive plaque has little inflammation, no myelin, and a glial scar.'}},
   {h: 'Alzheimer disease', v: {f: 'dm-plaques', cap: 'A: amyloid plaques between the cells. B: tau tangles inside neurons. C and D: a Lewy body and TDP-43, which often come with them.'}, p: `All neurodegenerative diseases share one idea: a **protein folds wrongly and piles up**. The protein gives the name, the place gives the signs.

Alzheimer disease is the most common dementia. Nearly half of the people over 85 have it in the figures of your slides. Most cases have no family history.

| | Plaque | Tangle |
| Protein | **Beta-amyloid** | **Tau** |
| Place | **Outside** the neuron | **Inside** the neuron |
| Look | Round, amyloid core, Congo red positive | Flame-shaped |

Also seen: **Hirano bodies** (bright pink rods), granulovacuolar bodies, amyloid in vessel walls.

**With the eye:** narrow gyri and wide sulci, first in the [[hippocampus::fig:dm-mta4~Coronal MRI: very small hippocampi and wide fluid spaces.]]. The ventricles grow to fill the gap: **hydrocephalus ex vacuo**, without raised pressure.

Genes: APP, PSEN1, PSEN2 in rare early families. APOE ε4 raises the risk.`, b: ['Wrong folding, wrong clearing: the protein piles up.', '[[Plaques outside, tangles inside::fig:dm-plaques~A: amyloid plaques between the cells. B: tau tangles inside neurons.]]: amyloid and tau.', 'First place: the [[hippocampus::fig:dm-mta4~Coronal MRI: very small hippocampi and wide fluid spaces.]]. So recent memory goes first.', 'Wide ventricles here mean **lost brain**, not pressure.'], see: [['Plaques and tangles', 'fig:dm-plaques~A: amyloid plaques between the cells. B: tau tangles inside neurons.'], ['Shrunken hippocampi', 'fig:dm-mta4~Coronal MRI: very small hippocampi and wide fluid spaces.'], ['Amyloid on PET', 'fig:dm-amyloid~Amyloid PET, negative above and positive below.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L']], q: {q: 'A flame-shaped structure fills a cortical neuron in an old man with dementia. Which protein is it?', o: ['Tau', 'Beta-amyloid', 'Alpha-synuclein', 'TDP-43'], a: 'Tau', w: 'Tangles are tau, inside the neuron. Beta-amyloid makes the plaques outside.'}},
   {h: 'Parkinson, Huntington, ALS', v: {f: 'mv-sn', cap: 'Brainstem slices. D and F: Lewy body disease, the dark band has faded. E and G: healthy. Parkinson disease loses the same cells.'}, p: `| Disease | Place | Hallmark | Signs |
| **Parkinson** | [[Substantia nigra::anat.html#stem/5/SNC~SNC]], locus coeruleus | **Lewy body**: alpha-synuclein | Slow, stiff, tremor at rest |
| **Huntington** | **Caudate**, putamen | Long **CAG repeat**, 4p16.3 | Chorea, mood, dementia |
| **ALS** | Anterior horn and [[corticospinal tract::anat.html#paths/cst]] | **TDP-43** | Wasting **and** brisk reflexes, normal sensation |

**Parkinson.** The dark dopamine cells die, so the nigra is **pale**. The cells that remain hold [[Lewy bodies::fig:mv-lewy~Round and long pink Lewy bodies (arrowheads) inside cells of the brainstem.]]: round, pink, with a pale halo. Most cases are sporadic. Rare families have a mutation or a double copy of the alpha-synuclein gene. Dopamine-blocking drugs, toxins, infection and Wilson disease can copy the signs.

**Huntington.** Autosomal dominant: each child has a 50% risk. The flat [[caudate::fig:mv-hd~Juvenile Huntington disease. C: small lentiform nuclei. D: flat caudate heads, so the front horns are wide.]] lets the front horns bulge. Neurons are lost, gliosis follows.

**ALS.** About 9 of 10 cases are sporadic. Median survival is 3 to 5 years. Breathing failure is the usual cause of death.`, b: ['The nigra is [[pale::fig:mv-sn~Brainstem slices. D and F: Lewy body disease, the dark band has faded. E and G: healthy.]]: the dopamine cells are gone.', 'The survivors hold [[Lewy bodies::fig:mv-lewy~Round and long pink Lewy bodies (arrowheads) inside cells of the brainstem.]], made of **alpha-synuclein**.', 'Chorea and a parent with it: [[flat caudate::fig:mv-hd~Juvenile Huntington disease. C: small lentiform nuclei. D: flat caudate heads, so the front horns are wide.]], **CAG repeat**.', 'Wasted hand, brisk knee, normal feeling: **ALS**, [[both motor neurons::anat.html#paths/cst]].'], see: [['Pale substantia nigra', 'fig:mv-sn~Brainstem slices. D and F: Lewy body disease, the dark band has faded. E and G: healthy.'], ['Lewy bodies', 'fig:mv-lewy~Round and long pink Lewy bodies (arrowheads) inside cells of the brainstem.'], ['Alpha-synuclein stain', 'fig:mv-lewy-ihc~The same bodies stained brown for alpha-synuclein (arrowheads).'], ['Rest tremor, recorded', 'lab.html#move/tremor/pdrest'], ['Flat caudate on MRI', 'fig:mv-hd~Juvenile Huntington disease. C: small lentiform nuclei. D: flat caudate heads, so the front horns are wide.'], ['Corticospinal tract', 'anat.html#paths/cst']], q: {q: 'A man of 45 has jerky, writhing movements. His father had the same. Which part of the brain has shrunk most?', o: ['Caudate nucleus', 'Substantia nigra', 'Hippocampus', 'Cerebellar vermis'], a: 'Caudate nucleus', w: 'Huntington disease: autosomal dominant, CAG repeat in the huntingtin gene on chromosome 4.'}},
   {h: 'The peripheral nerve', v: {f: 'np-teased', cap: 'Single nerve fibres. Top (C): the axon is dying and its myelin breaks into balls. Bottom (D): only a piece of myelin is missing between the arrows.'}, p: `A nerve answers injury in two ways.

| | Axon loss | Myelin loss |
| Tissue | [[Myelin in balls::fig:np-teased~Single nerve fibres. Top (C): the axon is dying and its myelin breaks into balls. Bottom (D): only a piece of myelin is missing between the arrows.]], the part beyond the injury dies | Short gaps in the myelin, axon kept |
| Examples | Diabetes, alcohol, drugs, a cut nerve | Guillain-Barré syndrome, CIDP |
| Repair | Slow, 1 mm a day | Fast, weeks to months |

**Diabetes** is the most common cause of neuropathy.

| Form | Picture |
| **Distal, symmetrical** (most common) | Numb, burning feet, then hands |
| Autonomic | Dizzy on standing, slow stomach, bladder, impotence |
| Focal | One nerve suddenly, for example the third nerve |

**Why:** high glucose makes sugar-coated proteins (AGE) and oxygen radicals, disturbs the metabolism of the axon, and [[thickens the small vessels::fig:np-diab-nerve~Diabetic nerve: few myelinated fibres, small clusters of regrowth (black arrows), vessels with thick walls (white arrows).]]. Good glucose control is the best protection.`, b: ['[[Axon or myelin::fig:np-teased~Single nerve fibres. Top (C): the axon is dying and its myelin breaks into balls. Bottom (D): only a piece of myelin is missing between the arrows.]]? This decides how fast the nerve recovers.', 'A [[normal nerve::fig:np-nerve-normal~A normal sural nerve cut across. Each dark ring is the myelin round one axon.]]: dark rings of myelin everywhere.', 'A [[diabetic nerve::fig:np-diab-nerve~Diabetic nerve: few myelinated fibres, small clusters of regrowth (black arrows), vessels with thick walls (white arrows).]]: few rings, thick vessel walls.', 'Diabetes: **both feet first**, mostly feeling.'], see: [['Axon loss, myelin loss', 'fig:np-teased~Single nerve fibres. Top (C): the axon is dying and its myelin breaks into balls. Bottom (D): only a piece of myelin is missing between the arrows.'], ['Normal nerve', 'fig:np-nerve-normal~A normal sural nerve cut across. Each dark ring is the myelin round one axon.'], ['Diabetic nerve', 'fig:np-diab-nerve~Diabetic nerve: few myelinated fibres, small clusters of regrowth (black arrows), vessels with thick walls (white arrows).'], ['Where it starts', 'fig:os-derm~Length-dependent loss begins at the toes and climbs.']], d: '**Cut or pressed nerves.** Neurapraxia: only myelin is hurt, full recovery in weeks. Axonotmesis: the axon is cut but its tube is intact, it grows back 1 mm a day. Neurotmesis: the whole nerve is cut, no recovery without surgery.'},
   {h: 'What the exams ask', v: {f: 'in-indiaink', cap: 'Cryptococcus in India ink. The clear halo is the capsule.'}, p: `| The story says | The answer is |
| Newborn, cloudy CSF | E. coli |
| Over 70, neutrophils | Listeria or pneumococcus |
| Langhans cells, caseation | TB |
| Clear capsule, HIV | Cryptococcus |
| Dog bite, inclusions | Negri bodies |
| Young woman, vision, then bladder | MS: TH1 and TH17 |
| Macrophages full of lipid | **Active** MS plaque |
| Pink rods in neurons, dementia | Hirano bodies |
| Small steps, mask face | Lewy bodies, **substantia nigra** |
| Chorea, flat caudate | Huntington |
| Wide ventricles, old, no headache | Hydrocephalus ex vacuo |

**Stains:** Luxol fast blue shows **myelin**. PAS shows **vessel walls**. Congo red shows **amyloid**. India ink shows the **capsule**.

The commonest trap: loss of neurons is the core of Alzheimer disease, Parkinson disease and ALS, but **not of MS**. MS takes the myelin first.`, b: ['India ink: [[a clear capsule::fig:in-indiaink~Cryptococcus in India ink: each yeast has a clear halo, its capsule.]]. Congo red: amyloid. Luxol fast blue: myelin.', 'Amyloid outside. **Tau, synuclein, TDP-43** inside the cell.', 'Pale [[nigra::fig:mv-sn~Brainstem slices. D and F: Lewy body disease, the dark band has faded. E and G: healthy.]]: Parkinson. Flat [[caudate::fig:mv-hd~Juvenile Huntington disease. C: small lentiform nuclei. D: flat caudate heads, so the front horns are wide.]]: Huntington.', 'MS takes **myelin**. The others take **neurons**.'], see: [['Pictures: dementia', 'lab.html#dementia/pics/plaq'], ['Pictures: movement', 'lab.html#move/pics/lewy'], ['Pictures: infection', 'lab.html#infect/pics/ink'], ['Ring lesions', 'lab.html#infect/ring/abs']]}],
  k: ['Glucose decides: very low in bacterial, normal in viral meningitis.', 'TB makes granulomas at the base. Cryptococcus has a clear capsule.', 'Active MS plaque: macrophages full of myelin. Inactive: a scar.', 'Amyloid and tau: Alzheimer. Alpha-synuclein: Parkinson. CAG: Huntington. TDP-43: ALS.', 'Diabetes hurts the longest nerves first: both feet.'],
  x: [{q: 'A man with untreated HIV has had a headache for three weeks. T2 MRI shows small bright pockets in both basal ganglia. What proves the cause?', o: ['Cryptococcal antigen in CSF', 'Oligoclonal bands in CSF', 'Congo red stain of a biopsy', 'Neutrophils in CSF'], a: 'Cryptococcal antigen in CSF', w: 'Soap-bubble lesions are spaces round the vessels filled with Cryptococcus.'}, {q: 'A dark-celled nucleus of the midbrain is pale in a man who died at 74. What did he have in life?', o: ['Tremor at rest and small steps', 'Jerky movements of all limbs', 'Attacks of blurred vision', 'Weak legs with wasting'], a: 'Tremor at rest and small steps', w: 'The pale nucleus is the substantia nigra: Parkinson disease.'}, {q: 'A woman of 62 has wasted hands with twitching muscles, brisk knees and normal sensation. Which protein collects in the neurons?', o: ['TDP-43', 'Beta-amyloid', 'Huntingtin', 'Alpha-synuclein'], a: 'TDP-43', w: 'Upper and lower motor neuron signs with normal sensation: ALS. TDP-43 is found in about 97%.'}],
  r: [['Pathology of multiple sclerosis: a review. PMC3915566', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3915566'], ['Inflammatory demyelination in biopsies: diagnostic review. Acta Neuropathol 2008', 'https://doi.org/10.1007/s00401-007-0320-8'], ['Tumefactive demyelination: neuropathology review. Front Neurol 2022', 'https://doi.org/10.3389/fneur.2022.868525'], ['NICE NG240. Meningitis (bacterial) and meningococcal disease. 2024', 'https://www.nice.org.uk/guidance/ng240']]},
 {t: 'Pathology: tumours', m: 20, g: ['Name and grade a glioma from its microscope picture and its genes', 'Put the microscope picture beside the MRI of the same tumour', 'Link each tumour syndrome with its gene'], full: [['Gliomas', 'course.html#tumour/3'], ['Meningioma, schwannoma, pituitary', 'course.html#tumour/4'], ['Children and syndromes', 'course.html#tumour/5']],
  s: [
   {h: 'How to think about a brain tumour', v: {lab: 'tumour/mri/ring', s: 16, v: 1, show: 1, cap: 'A real glioma in the right frontal lobe, T1 with contrast: a thick bright ring with a dark centre. Scroll through it.'}, p: `**Who?** There are two peaks: childhood and the sixth decade. In children it is the most common solid cancer. Of tumours that start in the brain or its covers, about 7 of 10 are benign, and the most common of these is the **meningioma**. The most common malignant one is the **glioblastoma**. Metastases are not counted here. In adults they are the most common of all. Fewer than 5% come from an inherited syndrome.

**Outside** (extra-axial): meningioma, schwannoma. **Inside** (intra-axial): gliomas.

**How bad? The WHO grade** uses the microscope **and** the genes. The signs for grades 3 and 4 below fit **astrocytoma**. Each tumour type has its own rules: an ependymoma never goes above grade 3.

| Grade | What is seen |
| 1 | Sharp border, slow. Removal can cure |
| 2 | Slow, but grows into the brain or comes back |
| 3 | **Many mitoses**, atypical nuclei |
| 4 | **Necrosis or new vessels** (microvascular proliferation), or a high-risk gene |

**Spread.** They seldom leave the nervous system. Some travel in the [[CSF::fig:tu-lepto~After contrast, bright lines follow the folds of the cerebellum, the brainstem and the cisterns (arrows).]]: **medulloblastoma**, ependymoma, germ cell tumour, lymphoma. Then the whole spine needs an MRI.`, b: ['First question: [[inside::lab.html#tumour/mri/ring/16/1/1]] or [[outside::fig:tu-mening~Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).]] the brain?', 'Astrocytoma, grade 3: **mitoses**. Grade 4: **necrosis or new vessels**.', 'Genes can raise the grade without any change under the microscope.', 'Medulloblastoma and ependymoma [[travel in the CSF::fig:tu-lepto~After contrast, bright lines follow the folds of the cerebellum, the brainstem and the cisterns (arrows).]]: scan the spine.'], see: [['Inside: a glioma', 'lab.html#tumour/mri/ring/16/1/1'], ['Outside: a meningioma', 'fig:tu-mening~Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).'], ['Spread in the CSF', 'fig:tu-lepto~After contrast, bright lines follow the folds of the cerebellum, the brainstem and the cisterns (arrows).'], ['Five questions for a mass', 'course.html#tumour/2']], q: {q: 'An IDH-mutant astrocytoma shows brisk mitoses and atypical nuclei, no necrosis, no new vessels, no high-risk gene. Which grade?', o: ['Grade 3', 'Grade 1', 'Grade 2', 'Grade 4'], a: 'Grade 3', w: 'Mitoses give grade 3. Necrosis, new vessels or loss of both CDKN2A/B copies give grade 4.'}},
   {h: 'Glioblastoma and astrocytoma', v: {f: 'tu-palis', cap: 'Glioblastoma under the microscope. Arrows: dead tissue with cells lined up at its edge (palisading). Arrowheads: clumps of new vessels.'}, p: `**Two genes give the name of a diffuse glioma.**

| Name | IDH | 1p/19q | Grade |
| **Glioblastoma** | **Normal (wildtype)** | Intact | 4 |
| **Astrocytoma** | Mutant | **Intact** | 2, 3 or 4 |
| **Oligodendroglioma** | Mutant | **Both lost** | 2 or 3 |

**Glioblastoma:** around 65, weeks of headache, weakness or seizures.

- Microscope: [[palisading necrosis::fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.]] and [[new clumped vessels::fig:tu-gbmhist~Two fields of one glioblastoma: necrosis (C) and a tuft of new vessel cells (D).]].
- MRI: the dead centre is dark and the living wall is bright, so you see a [[ring::fig:tu-gbmset~Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: dark wall, bright centre (arrow).]]. It often crosses the [[corpus callosum::lab.html#tumour/mri/callosum/14/1/1]].
**Astrocytoma, IDH-mutant:** a younger adult with a seizure. Loss of both copies of **CDKN2A/B** makes it grade 4, whatever the microscope shows. Even then patients live longer than with glioblastoma.`, d: 'An IDH-wildtype astrocytic tumour of an adult is also glioblastoma if only the **genes** say so: TERT promoter mutation, EGFR amplification, or chromosome 7 gained with 10 lost. The old names "IDH-mutant glioblastoma" and "anaplastic astrocytoma" ended in 2021.', b: ['Dead centre, cells in a fence: [[palisading necrosis::fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.]].', 'The same thing on MRI: [[a ring::fig:tu-gbmset~Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: dark wall, bright centre (arrow).]].', 'It crosses the [[corpus callosum::fig:tu-butterfly~Glioblastoma across the front of the corpus callosum.]]: the butterfly.', 'Young adult, seizure, [[IDH mutant::fig:tu-idh~Tumour cells stained brown by an antibody against the common IDH1 mutation. This tissue is an oligodendroglioma. An IDH-mutant astrocytoma stains in the same way.]]: better outlook.', '**CDKN2A/B lost**: grade 4, even if it looks calm.'], see: [['Palisading necrosis', 'fig:tu-palis~Glioblastoma. Arrows: dead tissue with cells lined up at its edge. Arrowheads: clumps of new vessels.'], ['Necrosis and vessels, closer', 'fig:tu-gbmhist~Two fields of one glioblastoma: necrosis (C) and a tuft of new vessel cells (D).'], ['The ring on MRI', 'fig:tu-gbmset~Glioblastoma, left temporal lobe. B: ring after contrast. C: oedema. D, the ADC map: dark wall, bright centre (arrow).'], ['Butterfly on MRI', 'fig:tu-butterfly~Glioblastoma across the front of the corpus callosum.'], ['IDH stain', 'fig:tu-idh~Tumour cells stained brown by an antibody against the common IDH1 mutation. This tissue is an oligodendroglioma. An IDH-mutant astrocytoma stains in the same way.'], ['Astrocytoma on MRI', 'fig:tu-mismatch~IDH-mutant astrocytoma, right temporal lobe: bright on T2 (a), darker with a bright rim on FLAIR (b).']], q: {q: 'A man of 66 has a mass across the corpus callosum. Biopsy: palisading necrosis. Which genes do you expect?', o: ['IDH normal, 1p/19q intact', 'IDH mutant, 1p/19q lost', 'IDH mutant, 1p/19q intact', 'IDH normal, 1p/19q lost'], a: 'IDH normal, 1p/19q intact', w: 'Glioblastoma is IDH-wildtype. Loss of 1p/19q belongs to oligodendroglioma.'}},
   {h: 'Oligodendroglioma', v: {f: 'tu-fried', cap: 'A: round nuclei and fine branching vessels. B: a clear halo round each nucleus, the fried egg (arrows). C: tumour cells round a neuron. D: calcium (arrows).'}, p: `An adult of about 40 with a **seizure** and a mass in the **frontal lobe**.

| Microscope | MRI and CT |
| [[Fried-egg cells::fig:tu-fried~Oligodendroglioma. A: round nuclei and fine branching vessels. B: a clear halo round each nucleus, the fried egg. D: calcium.]]: round nucleus, clear halo | Mass that reaches the [[cortex::fig:tu-oligo~Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow (d).]] |
| Fine branching vessels like **chicken wire** | Usually little contrast |
| Small grains of calcium | **Coarse calcium** on CT |

The halo is only made by fixing the tissue. The proof is **IDH mutation plus loss of 1p and 19q**.

It answers well to treatment, and many patients live longer than 10 years. Younger age, a start with seizures and full removal are good signs.`, b: ['Microscope: [[fried eggs and chicken wire::fig:tu-fried~Oligodendroglioma. A: round nuclei and fine branching vessels. B: a clear halo round each nucleus, the fried egg. D: calcium.]].', 'Adult, seizure, frontal lobe.', 'The same tumour type on a scan: [[calcium on CT::fig:tu-oligo~Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow (d).]].', 'Proof: IDH mutant **and** 1p/19q lost.'], see: [['Fried eggs', 'fig:tu-fried~Oligodendroglioma. A: round nuclei and fine branching vessels. B: a clear halo round each nucleus, the fried egg. D: calcium.'], ['Oligodendroglioma on a scan', 'fig:tu-oligo~Oligodendroglioma, left frontal lobe. T2 (a), FLAIR (b), coarse calcium on CT (c, arrows), blood flow (d).'], ['A mass without contrast', 'lab.html#tumour/mri/nonenh/13/2/1']]},
   {h: 'The child: three tumours at the back', v: {f: 'tu-pilo', cap: 'Pilocytic astrocytoma: a sharp cyst in the right cerebellum, dark on T1 (A) and white on T2 (B). These views show the cyst. The nodule in its wall lights up after contrast. This patient was already 24. Most are children.'}, p: `Morning headache, vomiting and unsteady walking in a child: look at the posterior fossa.

| | Pilocytic astrocytoma | Medulloblastoma | Ependymoma |
| Grade | **1** | **4** | 2 or 3 |
| Place | Cerebellum; optic nerve | Cerebellum, midline | **Fourth ventricle** |
| Scan | [[Cyst::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum. T1 (A), T2 (B).]] with a bright nodule | [[Solid, dark on ADC::fig:tu-medullo~A boy of five: a mass fills the space behind the brainstem and blocks the fourth ventricle.]] | [[Fills the ventricle::fig:tu-ependy~Ependymoma of the fourth ventricle in a boy of 13, on six MRI pictures.]] |
| Microscope | Hair-like cells, **Rosenthal fibres**, granular bodies | Small dark cells, many mitoses, **Homer Wright rosettes** | **Rosettes round vessels** |

**Three rosettes:** look at the centre.

- **Fibres** in the centre: Homer Wright, medulloblastoma.
- **A vessel** in the centre: pseudorosette, ependymoma.
- **An open channel** in the centre: true rosette, ependymoma.

Ependymoma in adults likes the **spinal cord**, and there it goes with NF2. "Anaplastic ependymoma" in old exams is today called grade 3. Above the tentorium the genes are ZFTA or YAP1. Pilocytic astrocytoma has a change in the MAPK pathway (BRAF).`, b: ['[[Cyst with a nodule::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum. T1 (A), T2 (B).]], hair-like cells, Rosenthal fibres: pilocytic, **grade 1**.', '[[Midline, solid::fig:tu-medullo~A boy of five: a mass fills the space behind the brainstem and blocks the fourth ventricle.]], small dark cells: medulloblastoma, **grade 4**.', '[[Inside the fourth ventricle::fig:tu-ependy~Ependymoma of the fourth ventricle in a boy of 13, on six MRI pictures.]], rosettes round vessels: ependymoma.', 'Rosette with fibres, with a vessel, or with a channel: read the **centre**.'], see: [['Pilocytic astrocytoma', 'fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum. T1 (A), T2 (B).'], ['Medulloblastoma', 'fig:tu-medullo~A boy of five: a mass fills the space behind the brainstem and blocks the fourth ventricle.'], ['Ependymoma', 'fig:tu-ependy~Ependymoma of the fourth ventricle in a boy of 13, on six MRI pictures.'], ['Fourth ventricle in 3D', 'anat.html#body/vent/vt:Fourth Ventricle']], q: {q: 'A boy of ten has a cerebellar cyst with a bright nodule. The tissue shows hair-like cells and thick pink fibres. Which grade?', o: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'], a: 'Grade 1', w: 'Pilocytic astrocytoma with Rosenthal fibres. Removal often cures it.'}},
   {h: 'Neuronal tumours, lymphoma and others', v: {f: 'tu-pcnsl', cap: 'Lymphoma in the right frontal lobe (circle). Even, solid enhancement (A), T2 (B), dark on the ADC map (C), FLAIR (D).'}, p: `| Tumour | Who and where | Tissue |
| **Ganglioglioma**, grade 1 | Young, **temporal lobe**, seizures for years; cyst with nodule | Odd ganglion cells **and** glial cells |
| **Central neurocytoma**, grade 2 | 20 to 40, inside the [[lateral or third ventricle::anat.html#body/vent/vt:Third Ventricle]] | Even round cells, **synaptophysin** positive |
| **Lymphoma** | Older, or weak immunity; beside the ventricles | [[Sheets of large B cells::fig:tu-lymhist~Lymphoma of the brain: sheets of large lymphoid cells, low power (A) and closer (B).]] |
| **Germinoma** (germ cell tumour) | Teenager, pineal or above the sella | Large clear cells with lymphocytes |
| **Haemangioblastoma**, grade 1 | Adult, [[cerebellum::fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum (left). The blood-flow map is red (right), because it is made of vessels.]] | Many small vessels, foamy cells |
| **Metastasis** | Known cancer; [[several, much oedema::fig:tu-mets~One ring with wide oedema in the right frontal lobe and a small second spot nearer the midline. T2 left, contrast right.]] | Looks like the first cancer |

Steroids can melt a lymphoma and hide the diagnosis. If the patient is stable, take the biopsy first.`, d: '**Paraneoplastic** syndromes are signs far from the tumour, made by the immune system. The cancer behind them is most often in the **lung** (small cell).', b: ['Even, beside the ventricles: [[lymphoma::fig:tu-pcnsl~Lymphoma, right frontal lobe to the corpus callosum. Even enhancement (A) and low ADC (C).]]. Biopsy before steroids.', 'Years of seizures, temporal cyst with a nodule: **ganglioglioma**.', 'In the [[ventricle::anat.html#body/vent/vt:Third Ventricle]], synaptophysin positive: **central neurocytoma**.', 'Adult, cerebellum, all vessels: [[haemangioblastoma::fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum (left). The blood-flow map is red (right), because it is made of vessels.]].'], see: [['Lymphoma on MRI', 'fig:tu-pcnsl~Lymphoma, right frontal lobe to the corpus callosum. Even enhancement (A) and low ADC (C).'], ['Lymphoma, microscope', 'fig:tu-lymhist~Lymphoma of the brain: sheets of large lymphoid cells, low power (A) and closer (B).'], ['Haemangioblastoma', 'fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum (left). The blood-flow map is red (right), because it is made of vessels.'], ['Metastases', 'fig:tu-mets~One ring with wide oedema in the right frontal lobe and a small second spot nearer the midline. T2 left, contrast right.'], ['Ventricles in 3D', 'anat.html#body/vent/vt:Third Ventricle']]},
   {h: 'Outside the brain: meninges and nerves', v: {f: 'tu-psammoma', cap: 'Meningioma. The cells turn round each other in whorls. The dark round grains (arrows) are psammoma bodies, layers of calcium.'}, p: `**Meningioma** grows from **arachnoid** (meningothelial) cells and sits on the dura. More often in women. The main known risk from outside is **ionising radiation** to the head.

- Microscope: [[whorls and psammoma bodies::fig:tu-psammoma~Meningioma: cells in whorls. The dark round grains (arrows) are psammoma bodies.]].
- MRI: bright, even, broad on the dura, [[dural tail::fig:tu-mening~Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).]].
- Most are grade 1.

**Tumours of nerves**

| | Schwannoma | Neurofibroma | MPNST |
| Cells | Schwann cells only | **Mixed**: Schwann cells, fibroblasts, axons | Malignant spindle cells |
| Tissue | Dense **Antoni A** with Verocay bodies, loose **Antoni B** | Loose, axons run through it | Mitoses, necrosis |
| Place | [[Eighth nerve::fig:tu-vs~T1 with contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.]], spinal roots | Skin, spinal roots | Limbs, **sciatic nerve** |
| Syndrome | NF2 | NF1 | **NF1** |

! A neurofibroma that suddenly grows or hurts may have become an MPNST (malignant peripheral nerve sheath tumour).`, d: '**Types of meningioma.** Grade 1: meningothelial, fibrous, transitional, psammomatous and others. Grade 2: atypical, chordoid, clear cell. Grade 3: anaplastic.', b: ['Microscope: [[whorls and psammoma bodies::fig:tu-psammoma~Meningioma: cells in whorls. The dark round grains (arrows) are psammoma bodies.]].', 'The same tumour type on MRI: [[a dural tail::fig:tu-mening~Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).]].', 'One deaf ear: [[schwannoma::fig:tu-vs~T1 with contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.]]. Dense and loose areas, Verocay bodies.', 'NF1 and a lump that grows fast: **MPNST**.'], see: [['Whorls, psammoma bodies', 'fig:tu-psammoma~Meningioma: cells in whorls. The dark round grains (arrows) are psammoma bodies.'], ['Meningioma on MRI', 'fig:tu-mening~Small right frontal meningioma. T2 (A), FLAIR (B), after contrast (C, D) with a dural tail (circle).'], ['Calcium on CT', 'fig:tu-mencalc~Plain CT: dense meningioma with calcium (black arrows) and oedema (white arrow).'], ['Meningioma on the falx', 'fig:tu-falx~Meningioma on the falx, seen from the front.'], ['Schwannoma on MRI', 'fig:tu-vs~T1 with contrast: a large right schwannoma (arrow) enters the ear canal and pushes the brainstem.'], ['Eighth nerve in 3D', 'anat.html#body/cn/tr:CNVIII']], q: {q: 'A woman of 52 has a mass on the dura. The cells form whorls with round calcium grains. Where do they come from?', o: ['The arachnoid', 'The ependyma', 'The Schwann cells', 'The choroid plexus'], a: 'The arachnoid', w: 'Meningioma grows from the meningothelial cells of the arachnoid.'}},
   {h: 'Families with tumours', v: {f: 'sl-cal-lisch', cap: 'NF1. Left: a café-au-lait macule on the skin. Right: Lisch nodules on the iris (arrows). The skin and the eyes often name the syndrome before the scan.'}, p: `All are mostly **autosomal dominant**. New mutations are common, so healthy parents do not exclude them.

| Syndrome | Gene | Look for |
| [[NF1::fig:tu-nf1~T2 MRI of a girl of three with NF1. C: optic pathway glioma (arrows).]] | NF1, 17q | [[Brown spots, iris nodules::fig:sl-cal-lisch~A café-au-lait macule (left) and Lisch nodules on the iris (right, arrows).]], armpit freckles, neurofibromas, **optic glioma** |
| [[NF2::fig:tu-nf2~Schwannomas in both ear canals (arrows).]] | NF2, 22q | **Both** eighth nerves, meningiomas, **spinal ependymoma** |
| [[Tuberous sclerosis::fig:tu-tsc~Tuberous sclerosis. CT: calcified nodules along the ventricles (arrows).]] | TSC1 (9q), TSC2 (16p) | Seizures, [[tubers::fig:sl-tsc-mri~Tuberous sclerosis. Red arrows: tubers under the cortex. Orange arrow: a nodule at the ventricle.]], **SEGA**, heart rhabdomyoma, kidney angiomyolipoma, [[facial bumps::fig:tu-angiof~Small firm bumps on the nose and cheek: facial angiofibromas.]] |
| [[Von Hippel-Lindau::fig:tu-vhleye~Haemangioblastomas of the retina with yellow leakage.]] | VHL, 3p25 | **Haemangioblastoma**, clear cell kidney cancer, phaeochromocytoma |
| Li-Fraumeni | **TP53** | Sarcoma, breast cancer, **choroid plexus carcinoma**, medulloblastoma, glioma |
| Turcot | **APC**, or mismatch repair genes | Bowel polyps with a brain tumour |

SEGA is a giant cell astrocytoma beside the ventricle. In Turcot, APC goes with **medulloblastoma** and the repair genes with **glioblastoma**.

NF2 is now named **NF2-related schwannomatosis**. Exams still say NF2.`, b: ['[[Brown spots::fig:sl-cal-lisch~A café-au-lait macule (left) and Lisch nodules on the iris (right, arrows).]] and [[optic glioma::fig:tu-nf1~T2 MRI of a girl of three with NF1. C: optic pathway glioma (arrows).]]: **NF1**.', '[[Both eighth nerves::fig:tu-nf2~Schwannomas in both ear canals (arrows).]]: **NF2**. Look at the spine too.', 'Seizures, [[nodules at the ventricles::fig:tu-tsc~Tuberous sclerosis. CT: calcified nodules along the ventricles (arrows).]], [[facial bumps::fig:tu-angiof~Small firm bumps on the nose and cheek: facial angiofibromas.]]: tuberous sclerosis.', 'Cerebellum, [[retina::fig:tu-vhleye~Haemangioblastomas of the retina with yellow leakage.]], kidney: **VHL, 3p**.', 'Sarcoma and breast cancer: **TP53**. Polyps: **APC**.'], see: [['NF1: skin and iris', 'fig:sl-cal-lisch~A café-au-lait macule (left) and Lisch nodules on the iris (right, arrows).'], ['NF1: optic glioma', 'fig:tu-nf1~T2 MRI of a girl of three with NF1. C: optic pathway glioma (arrows).'], ['NF2: both ears', 'fig:tu-nf2~Schwannomas in both ear canals (arrows).'], ['Tuberous sclerosis: CT', 'fig:tu-tsc~Tuberous sclerosis. CT: calcified nodules along the ventricles (arrows).'], ['Tuberous sclerosis: MRI', 'fig:sl-tsc-mri~Tuberous sclerosis. Red arrows: tubers under the cortex. Orange arrow: a nodule at the ventricle.'], ['VHL: the eye', 'fig:tu-vhleye~Haemangioblastomas of the retina with yellow leakage.']], q: {q: 'A girl had a sarcoma at one year. Her mother had breast cancer at 31. Which brain tumour fits this family best?', o: ['Choroid plexus carcinoma', 'Vestibular schwannoma', 'Haemangioblastoma', 'Optic nerve glioma'], a: 'Choroid plexus carcinoma', w: 'Li-Fraumeni syndrome: a TP53 mutation in all cells of the body.'}},
   {h: 'What the exams ask', v: {lab: 'tumour/mri/callosum', s: 14, v: 1, show: 1, cap: 'A glioma that crosses the corpus callosum, T1 with contrast.'}, p: `| The story says | The answer is |
| 60s, crosses the callosum, necrosis | Glioblastoma, IDH-wildtype |
| IDH mutant, 1p/19q lost, chicken wire | Oligodendroglioma |
| IDH mutant, CDKN2A/B lost | Astrocytoma **grade 4** |
| Child, cyst with nodule | Pilocytic astrocytoma |
| Child, small dark cells | Medulloblastoma |
| Fourth ventricle, GFAP and EMA positive | Ependymoma |
| Temporal lobe, ganglion cells | Ganglioglioma |
| Ventricle, synaptophysin | Central neurocytoma |
| Whorls, dural tail | Meningioma |
| Compact and loose areas, tinnitus | Schwannoma |
| Hundreds of polyps | Turcot, APC |
| Clear cell kidney cancer, 3p lost | Von Hippel-Lindau |

The commonest trap: **a cyst with a bright nodule** has three answers. Child, cerebellum: pilocytic. Adult, cerebellum: haemangioblastoma. Temporal lobe with seizures: ganglioglioma.`, b: ['Name the glioma by **IDH**, then **1p/19q**. Then grade it.', 'Cyst with nodule: [[child::fig:tu-pilo~Pilocytic astrocytoma: a sharp cyst in the right cerebellum. T1 (A), T2 (B).]] pilocytic, [[adult::fig:tu-hblast~Haemangioblastoma: a bright ring in the right cerebellum (left). The blood-flow map is red (right), because it is made of vessels.]] haemangioblastoma.', 'Cyst with nodule in the **temporal lobe**: ganglioglioma.', 'Fence of cells: glioblastoma. **Whorls**: [[meningioma::fig:tu-psammoma~Meningioma: cells in whorls. The dark round grains (arrows) are psammoma bodies.]]. Verocay: schwannoma.'], see: [['Name the picture', 'lab.html#tumour/pics/fried'], ['Scroll a butterfly glioma', 'lab.html#tumour/mri/callosum/14/1/1'], ['Practice cases', 'lab.html#tumour/cases/c1']]}],
  k: ['IDH normal: glioblastoma. IDH mutant: astrocytoma, or oligodendroglioma if 1p/19q is lost.', 'Astrocytoma: mitoses make grade 3. Necrosis, new vessels or loss of CDKN2A/B make grade 4.', 'Child: pilocytic is grade 1 and cystic, medulloblastoma is grade 4 and solid.', 'Meningioma: whorls, psammoma bodies, dural tail.', 'NF1: optic glioma. NF2: both eighth nerves. VHL: haemangioblastoma. TP53: choroid plexus carcinoma.'],
  x: [{q: 'A woman of 41 has a first seizure. A frontal mass has round cells with clear halos and coarse calcium. Which result proves the name?', o: ['IDH mutant and 1p/19q lost', 'IDH normal and EGFR amplified', 'BRAF fusion and no IDH change', 'NF2 lost and IDH normal'], a: 'IDH mutant and 1p/19q lost', w: 'Oligodendroglioma needs both gene findings. The fried-egg look alone is not enough.'}, {q: 'A man of 28 has headache and swollen discs. A mass lies inside the lateral ventricle. The even round cells are positive for synaptophysin. Which tumour?', o: ['Central neurocytoma', 'Ependymoma', 'Choroid plexus carcinoma', 'Medulloblastoma'], a: 'Central neurocytoma', w: 'Synaptophysin marks neuronal cells. Young adult and ventricle complete the picture.'}, {q: 'A man of 33 with brown skin spots has a painful thigh mass on the sciatic nerve that grew fast in three months. What do you fear?', o: ['A malignant nerve sheath tumour', 'A schwannoma with a cyst', 'A spinal ependymoma', 'A haemangioblastoma'], a: 'A malignant nerve sheath tumour', w: 'NF1 with a fast-growing, painful nerve mass: MPNST. The outlook is poor.'}],
  r: [['Louis et al. The 2021 WHO classification of CNS tumors. Neuro Oncol 2021', 'https://doi.org/10.1093/neuonc/noab106'], ['Ependymomas after the 2021 WHO classification: a review. PMC9763977', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763977'], ['Hamilton et al. The molecular basis of Turcot syndrome. N Engl J Med 1995', 'https://pubmed.ncbi.nlm.nih.gov/7661930/'], ['Legius et al. Revised diagnostic criteria for NF1. Genet Med 2021', 'https://doi.org/10.1038/s41436-021-01170-5']]}]},
{n: 'CNS imaging', d: 'Which scan, and how to read it.', l: [
 {t: 'Imaging 1: which scan, normal anatomy, spine', m: 18, g: ['Choose the right first test for a common story', 'Tell CT, T1, T2 and FLAIR apart in seconds', 'Find the landmarks of a normal brain and the place where a spinal root is pressed'], full: [['Reading a CT step by step', 'course.html#trauma/4'], ['Ventricles and CSF', 'course.html#anat/11'], ['Something presses on the cord', 'course.html#cordem/2']],
  s: [
   {h: 'Which test first?', v: {f: 'sc-mscc-ct', cap: 'The same level (T10) three times. The tumour in the canal (arrows) is clear on MRI (a), less clear on contrast CT (b), hard to see on plain CT (c). The right test shows the answer.'}, p: `| The story | First test |
| Head injury, sudden severe headache, acute stroke | **CT without contrast** |
| Major accident, neck tender | CT of the spine |
| Seizure, tumour, MS, small infarct | **MRI of the brain** |
| Weak legs, numb level, bladder | **MRI of the spine, now** |
| Sciatica for weeks, surgery planned | MRI of the lumbar spine |
| Neck or back pain with fever | [[MRI without and with contrast::fig:in-sea~MRI from the side: pus behind the cord from T5 to T10 (arrows).]] |
| Headache on the pill, clot in a sinus? | CT or MR **venography** |
| TIA, bruit in the neck | **Duplex ultrasound** of the carotids |
| Typical migraine, normal examination | **None** |

**CT** is fast and everywhere. It shows blood, bone and calcium, and it uses radiation. **MRI** is slower. It shows white matter, the posterior fossa and the cord much better, without radiation.

**Ultrasound** works in newborns, because the **fontanelle is open** and acts as a window. Also first for a newborn with a lump on the back.

No **skull X-ray** for brain injury. No scan for simple low back pain in the first 6 weeks.`, b: ['Brain tissue, white matter, cord: [[MRI shows more::fig:sc-mscc-ct~The same level (T10) three times. The tumour in the canal (arrows) is clear on MRI (a), less clear on contrast CT (b), hard to see on plain CT (c).]].', 'Blood, bone, hurry: **CT without contrast**.', 'Back pain with fever: [[MRI with contrast::fig:in-sea~MRI from the side: pus behind the cord from T5 to T10 (arrows).]].', 'Newborn: ultrasound through the **open fontanelle**.', 'Typical migraine: **no scan**.'], see: [['MRI and CT, same level', 'fig:sc-mscc-ct~The same level (T10) three times. The tumour in the canal (arrows) is clear on MRI (a), less clear on contrast CT (b), hard to see on plain CT (c).'], ['Infection in the spine', 'fig:in-sea~MRI from the side: pus behind the cord from T5 to T10 (arrows).'], ['Does he need a CT?', 'lab.html#trauma/rule']], q: {q: 'A man fell from a ladder. GCS 14, two vomits. Which test first?', o: ['CT without contrast', 'Skull X-ray', 'MRI with contrast', 'CT with contrast'], a: 'CT without contrast', w: 'It shows blood and bone in minutes. Contrast is white too and could hide blood.'}},
   {h: 'CT: density is grey', v: {lab: 'trauma/ct/ct47', s: 11, show: 1, cap: 'A real normal CT. White bone, grey brain, dark CSF. The white spots in the ventricles are normal calcium. Scroll up and down.'}, p: `CT sends X-rays from all sides and a computer builds slices. Each point gets a number, the **Hounsfield unit (HU)**.

| Tissue | HU | Looks |
| Air | -1000 | Black |
| Fat | -50 to -100 | Very dark |
| CSF, water | 0 | Dark |
| White matter | 20 to 30 | Grey |
| Grey matter | 30 to 40 | Lighter grey |
| **Fresh blood** | **65 to 95** | [[White::fig:ich~Plain CT: fresh blood is bright (left basal ganglia). Bone is white, CSF in the ventricles is dark.]] |
| Bone | 300 to over 1000 | Very white |

The words: bright is **hyperdense**, dark is **hypodense**.

**Windows** show the same slice in other greys: the brain window for brain and blood, the [[bone window::lab.html#trauma/ct/ct137/14/2/1]] for fractures.

**No contrast?** Then the arteries at the base are **not** bright.

**White and normal:** calcium in the [[choroid plexus::lab.html#trauma/ct/ct47/11/0/1]] and the pineal gland.`, b: ['[[Bone white::lab.html#trauma/ct/ct47/12/0/1]], brain grey, CSF dark. The patient\'s right is on your left.', '[[Fresh blood::fig:ich~Plain CT: fresh blood is bright (left basal ganglia). Bone is white, CSF in the ventricles is dark.]] is white: 65 to 95 HU.', 'Change to the [[bone window::lab.html#trauma/ct/ct137/14/2/1]]: now you see the fracture.', 'White spots in the [[choroid plexus::lab.html#trauma/ct/ct47/11/0/1]] are normal calcium.'], see: [['Normal CT', 'lab.html#trauma/ct/ct47/12/0/1'], ['Fresh blood', 'fig:ich~Plain CT: fresh blood is bright (left basal ganglia). Bone is white, CSF in the ventricles is dark.'], ['Bone window: a fracture', 'lab.html#trauma/ct/ct137/14/2/1'], ['Blood window, same patient', 'lab.html#trauma/ct/ct137/10/1/1'], ['Fracture in 3D', 'fig:tb-linear-fx~3D CT of a skull: a long straight fracture line in the frontal bone.']], q: {q: 'A spot deep in the left hemisphere measures 75 HU on a CT without contrast. What is it?', o: ['Fresh blood', 'Fat', 'CSF', 'Old infarct'], a: 'Fresh blood', w: 'Brain is 20 to 40, water is 0, fat is below 0. Fresh blood is 65 to 95.'}},
   {h: 'MRI: look at the fluid first', v: {lab: 'tumour/mri/nonenh', s: 13, v: 2, cap: 'T2: the CSF is white. Now press FLAIR: the same slice, the CSF turns black and the lesion in the left insula stays bright.'}, p: `MRI uses no X-rays. A strong **magnet** lines up the protons of the body. **Radio waves** push them, and they send a signal back.

| Sequence | CSF | Good for |
| **T1** | **Black**; white matter brighter than grey | Anatomy; with contrast: a leaking barrier |
| **T2** | **White** ("water is white") | Oedema, most diseases |
| **FLAIR** | **Black**, but lesions stay white | MS, lesions beside the ventricles |
| **DWI** | Dark | Fresh infarct, pus |
| **SWI, T2*** | | Blood and calcium: black |

**In three seconds:** CSF white is T2. CSF black and white matter brighter than grey is T1. CSF black and white matter darker than grey is FLAIR.

**Safety.** Ask about a pacemaker, clips, metal in the eye, other implants, and fear of narrow spaces.

**Your exam key** calls a **pacemaker** an absolute contraindication. **Guidelines today** allow MRI for most patients with one, under a strict protocol with cardiology. So the answer in practice is: stop and ask first.`, b: ['[[CSF white::lab.html#tumour/mri/nonenh/13/2]]: T2.', '[[CSF black, lesion white::lab.html#tumour/mri/nonenh/13/0]]: FLAIR, the same slice.', '[[CSF black::brain.html#atlas]], white matter brighter than grey: T1.', 'T1 with contrast: [[the leaking ring::lab.html#tumour/mri/ring/16/1/1]].', 'Pacemaker: **stop and ask** before the scan.'], see: [['T2', 'lab.html#tumour/mri/nonenh/13/2'], ['FLAIR, same slice', 'lab.html#tumour/mri/nonenh/13/0'], ['T1, normal brain', 'brain.html#atlas'], ['T1 with contrast', 'lab.html#tumour/mri/ring/16/1/1'], ['DWI: a fresh stroke', 'scan:rmca'], ['SWI: blood is black', 'fig:tb-dai-swi2~SWI: old and new blood is black.']], q: {q: 'On an axial MRI the ventricles are black and the white matter is brighter than the cortex. Which sequence?', o: ['T1', 'T2', 'FLAIR', 'DWI'], a: 'T1', w: 'On FLAIR the CSF is also black, but there the white matter is darker than the cortex.'}},
   {h: 'Vessels and nuclear scans', v: {f: 'ha-mrv', cap: 'MR venogram from the side. A: the superior sagittal sinus is blocked. B: open again after treatment (arrow).'}, p: `| Test | Use |
| **Duplex ultrasound** | Carotid narrowing: first, no needle, no radiation |
| **CT angiography** | [[Blocked artery::fig:cta-lvo~CT angiogram of the brain arteries. The marked left side has fewer branches: a large vessel is blocked.]], aneurysm, fast |
| MR angiography | Arteries without radiation |
| **Venography** (CT or MR) | Clot in a sinus |
| **Catheter angiography (DSA)** | The **gold standard**; it can also treat |

For DSA a catheter goes from the groin or wrist to the neck arteries. The computer takes away the bone, so only vessels remain. It can open an [[artery::fig:evt~a: CT angiogram of the neck in 3D. b: CT angiogram of the brain, left MCA blocked (arrow). c and d: catheter angiogram before and after the clot is removed.]] or close an aneurysm with coils.

Learn two vessels by shape: the [[circle of Willis::fig:os-willis~The circle of Willis, drawn.]] in the cistern at the base, and the [[superior sagittal sinus::fig:os-sinus~The dural sinuses, drawn. Compare them with the MR venogram.]], which runs under the vault from front to back.

**Nuclear scans** show function, not anatomy: [[dopamine endings::fig:dm-dat~Dopamine transporter scans. A is normal: two commas. B to E are abnormal.]] in Parkinson disease, blood flow in dementia, epilepsy and [[brain death::fig:tb-bd-spect~Perfusion scan in brain death: no tracer in the brain, only in the tissue around it.]].`, b: ['Clot in a vein? [[Venogram::fig:ha-mrv~MR venogram from the side. A: the superior sagittal sinus is blocked. B: open again after treatment (arrow).]]. The top sinus is missing in A.', 'Carotid: **duplex ultrasound** first.', 'Artery blocked? [[CT angiogram::fig:cta-lvo~CT angiogram of the brain arteries. The marked left side has fewer branches: a large vessel is blocked.]], in minutes.', 'Gold standard that also treats: [[catheter angiography::fig:evt~a: CT angiogram of the neck in 3D. b: CT angiogram of the brain, left MCA blocked (arrow). c and d: catheter angiogram before and after the clot is removed.]].', 'Function: [[nuclear scan::fig:dm-dat~Dopamine transporter scans. A is normal: two commas. B to E are abnormal.]].'], see: [['Sagittal sinus, blocked', 'fig:ha-mrv~MR venogram from the side. A: the superior sagittal sinus is blocked. B: open again after treatment (arrow).'], ['Blocked artery on CTA', 'fig:cta-lvo~CT angiogram of the brain arteries. The marked left side has fewer branches: a large vessel is blocked.'], ['Catheter angiogram', 'fig:evt~a: CT angiogram of the neck in 3D. b: CT angiogram of the brain, left MCA blocked (arrow). c and d: catheter angiogram before and after the clot is removed.'], ['Circle of Willis', 'fig:os-willis~The circle of Willis, drawn.'], ['The sinuses', 'fig:os-sinus~The dural sinuses, drawn. Compare them with the MR venogram.'], ['Dopamine scan', 'fig:dm-dat~Dopamine transporter scans. A is normal: two commas. B to E are abnormal.']]},
   {h: 'The normal brain, slice by slice', v: {g: 'vent', cap: 'The ventricles of a real brain in 3D. Turn them: two lateral ventricles, the slit of the third, the fourth below.'}, p: `**Three planes:** axial (flat), coronal (face to face), sagittal (from the side).

Scroll through a normal CT and name these, from below upwards:

1. **Fourth ventricle**, behind the [[pons::anat.html#body/vent/vt:Fourth Ventricle]].
2. **Cisterns round the midbrain:** a dark star. Open means there is room. [[See them::lab.html#trauma/ct/ct47/7/0/1]].
3. **Third ventricle:** a midline slit **between the two thalami**.
4. **Basal ganglia:** caudate beside the front horn, lentiform nucleus further out, the internal capsule between them.
5. **Insula:** cortex hidden in the Sylvian fissure.
6. **Lateral ventricles:** the same on both sides.
7. **Falx** straight, **sulci** [[reach the bone::lab.html#trauma/ct/ct47/20/0/1]].

**Midline shift** means the brain has gone under the falx: **subfalcine** herniation.

Press any part of the [[MRI atlas::brain.html#atlas]] to read its name.`, b: ['The midline slit between the thalami is the [[third ventricle::anat.html#body/vent/vt:Third Ventricle]].', 'On CT: the [[star of cisterns::lab.html#trauma/ct/ct47/7/0/1]] round the midbrain. Open or closed?', '[[Ventricles::lab.html#trauma/ct/ct47/12/0/1]] equal, falx straight.', '[[Sulci::lab.html#trauma/ct/ct47/20/0/1]] reach the bone everywhere.'], see: [['Cisterns on CT', 'lab.html#trauma/ct/ct47/7/0/1'], ['Ventricles on CT', 'lab.html#trauma/ct/ct47/12/0/1'], ['Sulci on CT', 'lab.html#trauma/ct/ct47/20/0/1'], ['Brain atlas, MRI', 'brain.html#atlas'], ['Third ventricle in 3D', 'anat.html#body/vent/vt:Third Ventricle'], ['Path of CSF', 'fig:os-csf~The path of CSF, drawn.']], q: {q: 'A mass blocks a narrow midline space between the two thalami. Which space is it?', o: ['Third ventricle', 'Fourth ventricle', 'Sylvian fissure', 'Cavum of the septum'], a: 'Third ventricle', w: 'Above the block both lateral ventricles grow.'}},
   {h: 'The neck: lines and soft tissue', v: {f: 'sc-reduction', cap: 'Side X-ray of the neck before and after a C5/6 dislocation was put back. Before: a step in the line of the vertebral bodies. After: a smooth line.'}, p: `**Three X-ray views:** lateral, front (AP), open mouth.

**Lateral view, in this order**

1. **Enough?** You must see from the skull base to the top of **T1**.
2. **Lines**, front to back: front of the bodies, back of the bodies, **spinolaminar line** (front edge of the spinous processes). All smooth. A [[step::fig:sc-dislocation~Side CT of the neck: a step between C5 and C6.]] means injury.
3. **Bones** and **disc spaces**.
4. **Soft tissue in front of the spine:** above C4 at most **one third** of a vertebral body, below C4 at most **one** body. Wider means bleeding from a hidden fracture.

**Open mouth view:** the **peg belongs to C2**. Its distance to the side masses of C1 must be equal on both sides.

**After a major accident use CT** of the neck, not X-ray. CT finds the fracture. **MRI** shows cord, discs and ligaments. In an [[unstable fracture::fig:sc-burst~Burst fracture on CT (A, B) and MRI (C, D): the back wall of the vertebra is pushed into the canal.]] the back wall of the vertebra enters the canal.`, b: ['Follow three lines. [[A step::fig:sc-reduction~Side X-ray of the neck before and after a C5/6 dislocation was put back. Before: the line along the vertebral bodies has a step. After: it is smooth.]] means injury.', 'Lateral view: count down to **T1**, or it is not enough.', 'The same step on [[CT::fig:sc-dislocation~Side CT of the neck: a step between C5 and C6.]]. After a big accident start with CT.', 'Wide soft tissue in front of C3: **hidden fracture**.', 'The peg is **C2**: open mouth view.'], see: [['Before and after on X-ray', 'fig:sc-reduction~Side X-ray of the neck before and after a C5/6 dislocation was put back. Before: the line along the vertebral bodies has a step. After: it is smooth.'], ['A step on CT', 'fig:sc-dislocation~Side CT of the neck: a step between C5 and C6.'], ['Burst fracture, CT and MRI', 'fig:sc-burst~Burst fracture on CT (A, B) and MRI (C, D): the back wall of the vertebra is pushed into the canal.']]},
   {h: 'The low back: where is the root pressed?', v: {lab: 'cordem/spine/disc', s: 7, v: 0, show: 1, cap: 'Real T2 MRI from the side. A dark lump behind the L4/5 disc pushes into the bright fluid. Scroll to the next slices.'}, p: `On T2 the sac is white, the roots are thin dark lines, a healthy disc is bright inside. Follow the root from the canal outwards:

| Place | What presses |
| **Disc level** (most common) | [[Disc herniation::lab.html#cordem/spine/disc/7/0/1]], narrow canal |
| **Lateral recess**, just below the disc | Worn **facet joints**, thick flavum ligament, bulging disc |
| **Foramen**, between the pedicles | Facet wear, [[slipped vertebra::lab.html#cordem/spine/narrow/8/0/1]], disc that moved up |
| **Extraforaminal** (rare) | Disc far to the side |

**Shape of the disc**

- **Protrusion:** the base is the widest part.
- **Extrusion:** the head is wider than the neck.

**Which root?** A disc beside the midline at L4/5 usually hits the root that passes down, **L5**. A disc in the foramen hits the root that leaves there, **L4**.

! Numb saddle, or trouble passing urine: [[the whole sac may be pressed::fig:sc-ces-sag~T2 from the side: a large L4/5 disc (arrow) blocks the bright fluid.]]. MRI at once.`, b: ['[[L4/5: a dark lump::lab.html#cordem/spine/disc/7/0/1]] behind the disc.', 'Compare a normal one: [[bright fluid all the way::lab.html#cordem/spine/normal/7/0/1]].', '[[Narrow canal::lab.html#cordem/spine/narrow/8/0/1]] with a slipped vertebra.', 'Head wider than neck: **extrusion**. Base widest: **protrusion**.', 'No fluid left and a numb saddle: [[emergency::fig:sc-ces-sag~T2 from the side: a large L4/5 disc (arrow) blocks the bright fluid.]].'], see: [['Normal lumbar MRI', 'lab.html#cordem/spine/normal/7/0/1'], ['Disc at L4/5', 'lab.html#cordem/spine/disc/7/0/1'], ['Narrow canal', 'lab.html#cordem/spine/narrow/8/0/1'], ['Fat round the roots, T1', 'lab.html#cordem/spine/normal/10/1/1'], ['Blocked sac', 'fig:sc-ces-sag~T2 from the side: a large L4/5 disc (arrow) blocks the bright fluid.'], ['Root by root', 'periph.html#where/root']], q: {q: 'MRI shows worn facet joints, a thick flavum ligament and a root pressed just below the disc level. Where is it pressed?', o: ['Lateral recess', 'Foramen', 'Extraforaminal', 'Central canal'], a: 'Lateral recess', w: 'Facet wear, thick ligament and bulging disc narrow the lateral recess.'}},
   {h: 'What the exams ask', v: {lab: 'trauma/ct/ct99', s: 12, show: 1, cap: 'A second normal CT with smaller ventricles. Both sides match, and that is what counts.'}, p: `| The story says | The answer is |
| First test, severe headache or trauma | CT without contrast |
| Skull X-ray shows fractures, next step | CT without contrast |
| CSF black, white matter bright | T1 |
| Protons, magnet, radio waves | MRI |
| Carotid, no needle | Duplex ultrasound |
| Newborn brain | Ultrasound, open fontanelle |
| Newborn with a lump on the back | Spinal ultrasound |
| Disc and root | MRI |
| White matter lesions | MRI better than CT |
| First seizure, young woman | MRI of the brain |
| Ptosis, tired in the evening | EMG, not a scan |
| Fever and stiff neck, no focal sign | Lumbar puncture |

The commonest trap: fever and stiff neck. If the question asks for the test **before** the puncture, the answer is CT without contrast. If it asks which picture shows the **inflamed meninges**, it is MRI with contrast. No scan is needed without focal signs, drowsiness, seizure, swollen discs or weak immunity.`, b: ['First test in an emergency: [[CT without contrast::lab.html#trauma/ct/ct47/12/0/1]].', 'Name the sequence by [[the colour of the CSF::lab.html#tumour/mri/nonenh/13/2]].', 'Disc, cord, white matter, seizure: **MRI**.', 'Meningitis without focal signs: **puncture**, no scan.'], see: [['Practise on real CTs', 'lab.html#trauma/ct/ct99/12/0/1'], ['Spine MRI to scroll', 'lab.html#cordem/spine/normal/7/0/1'], ['Spine picture test', 'lab.html#cordem/pics/burst']]}],
  k: ['Blood, bone or hurry: CT without contrast. Tissue, white matter or cord: MRI.', 'HU: water 0, brain 20 to 40, fresh blood 65 to 95.', 'CSF white: T2. CSF black: T1 or FLAIR.', 'Neck X-ray: see T1, follow three lines, check the soft tissue.', 'Extrusion: the head is wider than the neck.'],
  x: [{q: 'A woman of 31 has had throbbing headaches with zigzag lines for three months. The examination and discs are normal. Which scan?', o: ['No scan', 'CT without contrast', 'MRI with contrast', 'CT venography'], a: 'No scan', w: 'Typical migraine with a normal examination needs no imaging.'}, {q: 'On a lateral neck X-ray the soft tissue in front of C3 is as wide as the vertebral body. All lines are smooth. What does it suggest?', o: ['A hidden fracture with bleeding', 'A normal finding at this level', 'A disc herniation at C3/4', 'A narrow spinal canal'], a: 'A hidden fracture with bleeding', w: 'Above C4 the limit is one third of a vertebral body. Get a CT.'}, {q: 'A woman of 60 has had weak legs for two days, numb skin up to the navel and cannot pass urine. Which test?', o: ['MRI of the spine, now', 'MRI of the brain, now', 'CT of the head, now', 'EMG of the legs, this week'], a: 'MRI of the spine, now', w: 'A level on the trunk and a bladder problem mean the cord. Pressure on it must be found at once.'}],
  r: [['ACR Appropriateness Criteria. Low back pain: 2021 update', 'https://doi.org/10.1016/j.jacr.2021.08.002'], ['ACR Appropriateness Criteria. Suspected spine infection. 2021', 'https://doi.org/10.1016/j.jacr.2021.09.001'], ['SCMR consensus: MRI of patients with a cardiac device. 2024. PMC11211236', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11211236'], ['Lumbar disc nomenclature, version 2.0. Spine J 2014', 'https://pubmed.ncbi.nlm.nih.gov/24768732/']]},
 {t: 'Imaging 2: reading the common diseases', m: 19, g: ['Find the early signs of a stroke and tell core from penumbra', 'Name a bleed from its shape and its place', 'Recognise the scans of epilepsy, abscess, herpes encephalitis and MS'], full: [['Reading stroke scans', 'course.html#stroke/6'], ['Epidural and subdural haematoma', 'course.html#trauma/5'], ['Abscess and the ring', 'course.html#infect/6']],
  s: [
   {h: 'Stroke on plain CT', v: {f: 'aspects', cap: 'A normal plain CT. On the right the regions of the MCA territory are drawn. Learn the lentiform nucleus and the insula: an early infarct blurs them.'}, p: `The first CT has one main job: **exclude blood**. In the first hours an infarct may look normal. Look for four early signs:

| Sign | What you see | Why |
| **Dense MCA** | [[A bright line::fig:core~Plain CT (a): the left MCA is a bright line (arrow). Blood flow (b), blood volume (c) and transit time (d).]] | The clot in the artery |
| **Insular ribbon** lost | Insula has no grey edge | Swollen cortex |
| **Lentiform nucleus** blurred | It melts into the white matter | Swollen deep grey matter |
| Flat sulci | One side has no grooves | Swelling |

Dense MCA is a sign in the **vessel**. The others are signs in the **brain tissue**.

Later the infarct is a clear **dark area** (hypodense). Two clues prove it:

- it fits **one arterial territory**
- it takes **grey and white matter together**

The reason is **cytotoxic oedema**: cells without energy take up water. Tumour oedema is vasogenic. It follows the white matter and spares the cortex.`, b: ['First job of the CT: **no blood**.', 'A [[bright artery::fig:core~Plain CT (a): the left MCA is a bright line (arrow). Blood flow (b), blood volume (c) and transit time (d).]]: the clot itself.', 'Look at the [[lentiform nucleus and the insula::fig:aspects~A normal plain CT with the regions of the MCA territory drawn on it (right). Yellow: caudate. Light blue: lentiform nucleus. Dark blue: insula.]]: are the borders still sharp?', 'Dark, one territory, **grey and white together**: infarct.'], see: [['Bright artery on CT', 'fig:core~Plain CT (a): the left MCA is a bright line (arrow). Blood flow (b), blood volume (c) and transit time (d).'], ['Regions to check', 'fig:aspects~A normal plain CT with the regions of the MCA territory drawn on it (right). Yellow: caudate. Light blue: lentiform nucleus. Dark blue: insula.'], ['Left MCA stroke, DWI', 'scan:lmca'], ['What an MCA stroke does', 'course.html#stroke/4']], q: {q: 'Which one is an early sign in the brain tissue, not in the vessel?', o: ['Loss of the insular ribbon', 'Dense MCA', 'Blocked M1 on CT angiography', 'Empty delta sign'], a: 'Loss of the insular ribbon', w: 'The dense MCA is the clot. The insula is swollen cortex.'}},
   {h: 'Stroke: vessel, perfusion, MRI', v: {f: 'evt', cap: 'One patient. b: CT angiogram, the left MCA stops (white arrow). c: catheter angiogram, the same block (black arrow). d: the clot is out and the branches fill again. a: the neck arteries in 3D.'}, p: `**CT angiography** shows the [[blocked artery::fig:evt~b: CT angiogram, left MCA blocked (arrow). c and d: before and after the clot is removed.]]. Remember: the left side of the picture is the patient's right.

**Perfusion** asks: dead, or only silent?

| Map | Core (dead) | Penumbra (can be saved) |
| Transit time (MTT, Tmax) | Long | Long |
| Blood flow (CBF) | Very low | Lower |
| **Blood volume (CBV)** | **Very low** | **Normal or high** |

Blood volume decides. In the penumbra the vessels open wide and hold the blood, so the volume stays up.

**MRI** is the most sensitive test in the first hours.

| | Fresh infarct |
| DWI | [[Bright::scan:lmca]] |
| ADC | **Dark** |
| FLAIR | Normal at first, bright after some hours |

DWI bright and FLAIR still normal: probably less than 4.5 hours old.

CT normal, but still a stroke in your mind? Next scan: **MRI**. Do not delay treatment for it.`, b: ['[[Where does the artery stop?::fig:evt~b: CT angiogram, left MCA blocked (arrow). c and d: before and after the clot is removed.]] CT angiography.', 'Green minus purple: [[tissue to save::fig:ctp~Purple: dead tissue, 48 mL. Green: all tissue with slow flow, 128 mL. The difference, 80 mL, can still be saved.]].', 'Volume **low**: dead. Volume **kept**: penumbra.', '[[Bright on DWI::scan:lmca]], dark on ADC: fresh infarct.'], see: [['Artery blocked, then open', 'fig:evt~b: CT angiogram, left MCA blocked (arrow). c and d: before and after the clot is removed.'], ['Core and penumbra', 'fig:ctp~Purple: dead tissue, 48 mL. Green: all tissue with slow flow, 128 mL. The difference, 80 mL, can still be saved.'], ['Left MCA on DWI', 'scan:lmca'], ['Right MCA on DWI', 'scan:rmca'], ['Diffusion and perfusion', 'fig:wake~A stroke found on waking. Right deep infarct on diffusion (a, circle). Blood flow low (b), and a much larger area with delay (c, red).']], q: {q: 'In one area the transit time is long, blood flow is lower and blood volume is normal. What is this tissue?', o: ['Penumbra', 'Core', 'Old infarct', 'Haemorrhage'], a: 'Penumbra', w: 'Kept blood volume means living tissue. In the core the volume is very low.'}},
   {h: 'Bleeding after trauma: read the shape', v: {lab: 'trauma/ct/ct434', s: 16, show: 1, cap: 'A bright lens with sharp edges on the right: epidural haematoma. Compare it with the crescent of a subdural.'}, p: `| Shape on plain CT | Name | Clue |
| [[Lens::lab.html#trauma/ct/ct434/16/0/1]] | **Epidural** | Fracture beside it; stops at sutures |
| [[Crescent::lab.html#trauma/ct/ct61/15/0/1]] | **Subdural** | Crosses sutures, not the midline |
| [[White sulci, cisterns::lab.html#trauma/ct/ct378/8/0/1]] | **Subarachnoid** | Follows the folds |
| [[Patches beside the bone::lab.html#trauma/ct/ct28/5/0/1]] | **Contusion** | Frontal base, temporal tip |
| Almost normal, deep coma | **Diffuse axonal injury** | [[Black dots on SWI or GRE::fig:tb-dai-swi2~SWI: many dark spots at the border of grey and white matter, a large one in the corpus callosum.]] |

Epidural, subdural and subarachnoid blood is **extra-axial** (outside the brain). Contusion and axonal injury are **intra-axial**.

**Age of a subdural:** white when fresh, grey like brain after about 1 to 3 weeks, [[dark::lab.html#trauma/ct/ct155/10/0/1]] when old. So a subdural can have **different densities**.

**Diffuse axonal injury has three steps:** lobes, then corpus callosum, then brainstem.

The most important finding for surgery, with the thickness of the clot, is the [[midline shift::fig:tb-herniation~Left subdural (dashed line) with midline shift to the right (arrow).]].`, b: ['[[Lens::lab.html#trauma/ct/ct434/16/0/1]]: epidural.', '[[Crescent::lab.html#trauma/ct/ct61/15/0/1]]: subdural. Old blood is [[dark::lab.html#trauma/ct/ct155/10/0/1]].', 'White [[cisterns and fissures::lab.html#trauma/ct/ct378/8/0/1]]: subarachnoid.', 'Spots at the [[frontal base::lab.html#trauma/ct/ct28/5/0/1]]: contusion.', 'Coma and a calm CT: [[SWI::fig:tb-dai-swi2~SWI: many dark spots at the border of grey and white matter, a large one in the corpus callosum.]].'], see: [['Lens', 'lab.html#trauma/ct/ct434/16/0/1'], ['Crescent', 'lab.html#trauma/ct/ct61/15/0/1'], ['Old subdural', 'lab.html#trauma/ct/ct155/10/0/1'], ['Both sides, old', 'fig:tb-csdh~Chronic subdurals: on the right side (A) and on both sides (B). They are darker than brain.'], ['Cisterns', 'lab.html#trauma/ct/ct378/8/0/1'], ['Contusions', 'lab.html#trauma/ct/ct28/5/0/1'], ['Torn axons', 'fig:tb-dai-swi2~SWI: many dark spots at the border of grey and white matter, a large one in the corpus callosum.']], q: {q: 'A man of 54 fell. CT: a white crescent over the right temporal lobe that stops at the midline. Name it.', o: ['Acute subdural', 'Epidural', 'Chronic subdural', 'Contusion'], a: 'Acute subdural', w: 'White means fresh, crescent means subdural. The falx stops it at the midline.'}},
   {h: 'Bleeding without trauma: read the place', v: {f: 'ich', cap: 'Plain CT. A deep white haemorrhage in the left basal ganglia, the typical site for high blood pressure.'}, p: `| Place | Think of |
| [[Basal ganglia::fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.]], thalamus, pons, **cerebellum** | High blood pressure |
| [[A lobe, old person::fig:dm-caacss~a: old blood along the surface (circles) in amyloid angiopathy. b: one year later, a large lobar haemorrhage at the back on the left (arrows).]], normal pressure | **Amyloid angiopathy** |
| A lobe, young person | AVM, cavernoma |
| [[Basal cisterns::fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures between the lobes (B).]] | Ruptured **aneurysm**, about 8 of 10 |
| Near the midline at the top, both sides | Clot in a sinus |

**Cerebellar bleed:** high blood pressure, sudden headache at the back, vomiting, cannot stand. The white ball can press on the brainstem within hours.

**Amyloid angiopathy** leaves many [[black dots in the lobes::fig:dm-caa~Blood-sensitive MRI, man of 75: many small black dots, only in the lobes (arrows). Amyloid angiopathy.]] on SWI.

**Sinus thrombosis:** young woman, the pill or after birth, headache. Ask for **CT or MR venography**. After contrast the clot is a dark triangle: the [[empty delta sign::fig:ha-delta~CT venogram: contrast runs round a dark clot in the sagittal sinus (arrows). The empty delta sign.]].`, b: ['A [[deep bleed::fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.]]: high blood pressure.', 'Old person, [[a lobe::fig:dm-caacss~a: old blood along the surface (circles) in amyloid angiopathy. b: one year later, a large lobar haemorrhage at the back on the left (arrows).]], normal pressure: amyloid angiopathy.', 'It leaves [[black dots::fig:dm-caa~Blood-sensitive MRI, man of 75: many small black dots, only in the lobes (arrows). Amyloid angiopathy.]] on SWI.', 'Headache on the pill: venogram, the [[empty delta::fig:ha-delta~CT venogram: contrast runs round a dark clot in the sagittal sinus (arrows). The empty delta sign.]].'], see: [['Deep bleed', 'fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.'], ['Lobar bleed', 'fig:dm-caacss~a: old blood along the surface (circles) in amyloid angiopathy. b: one year later, a large lobar haemorrhage at the back on the left (arrows).'], ['Black dots on SWI', 'fig:dm-caa~Blood-sensitive MRI, man of 75: many small black dots, only in the lobes (arrows). Amyloid angiopathy.'], ['Cisterns full of blood', 'fig:ha-sah~White blood in the cisterns at the base (A) and in the fissures between the lobes (B).'], ['Clot in the sinus', 'fig:ha-delta~CT venogram: contrast runs round a dark clot in the sagittal sinus (arrows). The empty delta sign.']]},
   {h: 'Epilepsy: look for the scar', v: {f: 'hs', cap: 'Coronal T2 MRI. The right hippocampus (circle, left side of the picture) is small and bright: mesial temporal sclerosis.'}, p: `**MRI** is the test, with thin slices through the temporal lobes.

| Cause | On MRI | Story |
| **Mesial temporal sclerosis** | [[Small, bright hippocampus::fig:hs~Coronal T2: the right hippocampus (circle) is small and bright. Compare it with the other side.]] | Rising feeling in the stomach, staring, drugs fail |
| **Focal cortical dysplasia** | Blurred grey-white border; a [[band to the ventricle::fig:fcd~Coronal FLAIR (a): a bright band runs from the cortex towards the ventricle (arrow). Close view (d): blurred border under the cortex (arrows).]] (transmantle sign) | Child, drugs fail |
| **Cavernoma** | **Popcorn** centre, black iron rim on T2; largest on SWI | First seizure, or a family |
| **Ganglioglioma** | Temporal cyst with a bright nodule, **calcium** | Young, seizures for years |
| Tuberous sclerosis | [[Tubers, nodules at the ventricle::fig:sl-tsc-mri~Tuberous sclerosis. Red arrows: tubers under the cortex. Orange arrow: a nodule at the ventricle.]] | Skin signs |

**SWI** makes old blood look black and **larger than it is** (blooming), so it finds the smallest cavernoma. Cavernomas often sit beside an abnormal vein (developmental venous anomaly).`, d: '**Two differences.** Your slides say surgery for mesial temporal sclerosis frees up to 80% from seizures. Other sources say about two thirds. One exam key for cortical dysplasia says **PET-CT**. In practice **MRI with an epilepsy protocol** comes first, and PET helps when the MRI is normal.', b: ['Small and bright: [[mesial temporal sclerosis::fig:hs~Coronal T2: the right hippocampus (circle) is small and bright. Compare it with the other side.]].', 'Band from the cortex to the ventricle: [[cortical dysplasia::fig:fcd~Coronal FLAIR (a): a bright band runs from the cortex towards the ventricle (arrow). Close view (d): blurred border under the cortex (arrows).]].', 'Popcorn, black rim: **cavernoma**. SWI turns [[old blood black::fig:dm-caa~Blood-sensitive MRI, man of 75: many small black dots, only in the lobes (arrows). Amyloid angiopathy.]].', 'Temporal cyst, nodule, calcium: **ganglioglioma**.'], see: [['Small bright hippocampus', 'fig:hs~Coronal T2: the right hippocampus (circle) is small and bright. Compare it with the other side.'], ['Cortical dysplasia', 'fig:fcd~Coronal FLAIR (a): a bright band runs from the cortex towards the ventricle (arrow). Close view (d): blurred border under the cortex (arrows).'], ['Tubers', 'fig:sl-tsc-mri~Tuberous sclerosis. Red arrows: tubers under the cortex. Orange arrow: a nodule at the ventricle.'], ['Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L'], ['Temporal spikes on EEG', 'eeg:t5']], q: {q: 'A man has his first seizure. T2 MRI: a lesion like popcorn with a black rim. What makes the rim black?', o: ['Iron from old blood', 'Calcium in the bone', 'Fat in the wall', 'Air from infection'], a: 'Iron from old blood', w: 'Haemosiderin. This is a cavernoma, which bleeds a little again and again.'}},
   {h: 'Infection: ring, temporal lobe, meninges', v: {f: 'in-abscess', cap: 'One patient with brain abscesses: oedema (a), a bright centre on diffusion (b), a thin smooth ring after contrast (c), a second abscess (d).'}, p: `**Abscess.** First a soft infected area (**cerebritis**), then from about 10 to 14 days a wall. After contrast: a **thin smooth ring**. The pus is [[bright on DWI and dark on ADC::fig:in-otogenic~Abscess: bright on diffusion (A), dark on ADC (B).]].

| Ring | Clue |
| **Abscess** | Thin wall, pus bright on DWI, fever, sinus or ear |
| **Glioblastoma** | [[Thick uneven wall::fig:tu-gbmset~Glioblastoma. B: thick ring after contrast. D, the ADC map: dark wall, bright centre (arrow).]] |
| **Metastasis** | [[Often several, much oedema::fig:tu-mets~One ring with wide oedema and a small second spot nearer the midline: metastases.]] |

**Herpes encephalitis.** Fever, strange behaviour, seizure. FLAIR is bright in the [[medial temporal lobe and insula::fig:in-hsv~FLAIR: bright right medial temporal lobe (A) and insula (B).]], and the basal ganglia are spared. Start aciclovir before the scan. **Immune** encephalitis can look [[the same::fig:in-limbic~Limbic encephalitis: both hippocampi are bright.]].

**Meningitis.** The scan is often normal. MRI with contrast may show [[bright meninges::fig:in-crypto-enh~After contrast the meninges shine in the sulci (arrows).]]. The scan is for the complications, **HACTIVE**: **H**ydrocephalus, **A**bscess, **C**erebritis and cranial nerves, **T**hrombosis, **I**nfarct, **V**: [[ventriculitis::fig:in-ventriculitis~Diffusion MRI: pus lies at the back of both ventricles.]], **E**: [[extra-axial pus::fig:in-empyema~Diffusion (A): a bright strip of pus over the left hemisphere (arrow). FLAIR (B): the whole collection.]]. After meningitis a baby's head grows too fast: **hydrocephalus**.`, b: ['Smooth ring, [[bright pus on DWI::fig:in-abscess~One patient: oedema (a), a bright centre on diffusion (b), a smooth ring after contrast (c), a second abscess (d).]]: abscess.', '[[Thick uneven ring::fig:tu-gbmset~Glioblastoma. B: thick ring after contrast. D, the ADC map: dark wall, bright centre (arrow).]]: glioblastoma. Several: [[metastases::fig:tu-mets~One ring with wide oedema and a small second spot nearer the midline: metastases.]].', 'Fever, strange, [[temporal lobe and insula::fig:in-hsv~FLAIR: bright right medial temporal lobe (A) and insula (B).]]: **HSV**. Aciclovir first.', 'Meningitis: scan for **complications**, as [[pus in the ventricles::fig:in-ventriculitis~Diffusion MRI: pus lies at the back of both ventricles.]].'], see: [['Abscess, four views', 'fig:in-abscess~One patient: oedema (a), a bright centre on diffusion (b), a smooth ring after contrast (c), a second abscess (d).'], ['Pus on DWI and ADC', 'fig:in-otogenic~Abscess: bright on diffusion (A), dark on ADC (B).'], ['Thick ring: glioblastoma', 'fig:tu-gbmset~Glioblastoma. B: thick ring after contrast. D, the ADC map: dark wall, bright centre (arrow).'], ['Metastases', 'fig:tu-mets~One ring with wide oedema and a small second spot nearer the midline: metastases.'], ['Herpes on FLAIR', 'fig:in-hsv~FLAIR: bright right medial temporal lobe (A) and insula (B).'], ['Bright meninges', 'fig:in-crypto-enh~After contrast the meninges shine in the sulci (arrows).'], ['Ring trainer', 'lab.html#infect/ring/abs']], q: {q: 'A man has fever and confusion. FLAIR is bright in the insula and the medial temporal lobe, the basal ganglia are normal. First step?', o: ['Aciclovir into a vein', 'Biopsy of the insula', 'High-dose steroids alone', 'Thrombolysis'], a: 'Aciclovir into a vein', w: 'Herpes simplex until excluded. An MCA infarct usually takes the basal ganglia too.'}},
   {h: 'MS, headache and nerves', v: {f: 'ms-dawson', cap: 'FLAIR from a patient with MS. Oval lesions point away from the ventricles (arrows): Dawson fingers.'}, p: `**MS** on FLAIR: white **oval** lesions, at a **right angle** to the ventricles. Look in four places in the brain and cord:

- [[beside the ventricles::mri:case2/pv/1]]
- [[touching the cortex::mri:case2/jc/0]]
- [[brainstem and cerebellum::mri:case2/it/0]]
- spinal cord

The **optic nerve** counts as the fifth place since 2024.

Lesions that take up contrast are **new**. So one scan can show old and new lesions together: spread in time.

**ADEM** is the look-alike: a child, days to weeks after an infection or a vaccine, drowsy, with large cloudy lesions, mostly of the same age.

**Headache.** Migraine can leave small white spots. Typical migraine needs no scan, red flags do.

**Arachnoid cyst.** It behaves **exactly like CSF** on every sequence. Mostly harmless.`, d: '**Peripheral nerves.** [[Ultrasound::fig:np-us-normal~Ultrasound of a normal nerve (between the arrowheads).]] shows a trapped nerve near the skin. [[MRI::fig:np-cidp-mrn~MRI of the nerve plexus in CIDP: thick bright nerves.]] shows the plexus and the roots.', b: ['Ovals at a right angle to the ventricle: [[Dawson fingers::fig:ms-dawson~Oval lesions that point away from the ventricles (arrows): Dawson fingers.]].', 'Real FLAIR: [[beside the ventricle::mri:case2/pv/1]], then [[at the cortex::mri:case2/jc/0]].', 'Contrast marks the **new** lesion. [[Compare two scans::cmp:pair4/0]].', 'Child after an infection, drowsy, large cloudy lesions: **ADEM**.'], see: [['Dawson fingers', 'fig:ms-dawson~Oval lesions that point away from the ventricles (arrows): Dawson fingers.'], ['Beside the ventricle', 'mri:case2/pv/1'], ['Touching the cortex', 'mri:case2/jc/0'], ['In the brainstem', 'mri:case2/it/0'], ['Old scan, new scan', 'cmp:pair4/0'], ['Nerve on ultrasound', 'fig:np-us-normal~Ultrasound of a normal nerve (between the arrowheads).'], ['Plexus on MRI', 'fig:np-cidp-mrn~MRI of the nerve plexus in CIDP: thick bright nerves.']]},
   {h: 'What the exams ask', v: {lab: 'trauma/ct/ct61', s: 15, show: 1, cap: 'A white crescent with severe midline shift: acute subdural haematoma.'}, p: `| The scan shows | The answer is |
| Dark area, one territory, grey and white | Infarct, **cytotoxic** oedema |
| Bright line in the fissure, no contrast | Dense MCA: clot |
| DWI bright, ADC dark | Fresh infarct |
| Lens | Epidural |
| Crescent | Subdural. With shift: operate (key: decompressive craniectomy) |
| Dark crescents on both sides | Chronic subdurals |
| Old, normal pressure, bleed in a lobe | Amyloid angiopathy |
| White ball in the cerebellum | High blood pressure |
| Small bright hippocampus | Mesial temporal sclerosis |
| Popcorn, black rim | Cavernoma |
| Smooth ring and fever | Abscess |
| Temporal lobe and insula | Herpes simplex |
| CSF-like cyst | Arachnoid cyst |

**"First test"** means CT without contrast. **"Best for a fresh infarct"** means DWI.

The commonest trap: **bright** on CT **without** contrast is blood, clot or calcium, never a fresh infarct.`, b: ['[[Shape::lab.html#trauma/ct/ct61/15/0/1]] names the bleed after trauma.', '**Dark** on CT: infarct. **White** without contrast: blood, clot or calcium.', '[[Place::fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.]] names the bleed without trauma.', '"First test": CT. "Best for a fresh infarct": [[DWI::scan:rmca]].'], see: [['Trauma CT trainer', 'lab.html#trauma/ct/ct61/15/0/1'], ['Ring trainer', 'lab.html#infect/ring/gbm'], ['Stroke scans', 'stroke.html#scans'], ['Right MCA on DWI', 'scan:rmca']]}],
  k: ['Infarct: one territory, grey and white together, DWI bright, ADC dark.', 'Core: blood volume very low. Penumbra: blood volume kept.', 'After trauma read the shape. Without trauma read the place.', 'Small bright hippocampus, popcorn, band to the ventricle: three causes of epilepsy.', 'Smooth ring with bright pus on DWI: abscess. Temporal lobe and insula: HSV.'],
  x: [{q: 'A woman of 79 with normal blood pressure and no blood thinner has a large white bleed in the left parietal lobe. What is the likely cause?', o: ['Amyloid angiopathy', 'High blood pressure', 'Ruptured berry aneurysm', 'Bridging vein tear'], a: 'Amyloid angiopathy', w: 'Lobar, old, normal pressure. Hypertensive bleeds lie deep.'}, {q: 'A driver is in deep coma after a crash at high speed. CT shows no clot and no shift. Which sequence explains the coma?', o: ['SWI or GRE', 'T1 with contrast', 'MR angiography', 'FLAIR of the spine'], a: 'SWI or GRE', w: 'It shows the small black bleeds of diffuse axonal injury.'}, {q: 'A man has had a weak left hand for three hours. CT is normal. DWI is bright in the right motor cortex. How is the ADC map if the infarct is fresh?', o: ['Dark there', 'Bright there', 'Normal there', 'Bright on both sides'], a: 'Dark there', w: 'Water cannot move in swollen cells. Bright on both maps would mean old change shining through.'}],
  r: [['Cavernous malformations on MRI: a review. Indian J Radiol Imaging 2024', 'https://doi.org/10.1055/s-0044-1779587'], ['Dyckhoff-Shen et al. The ESCMID brain abscess guideline, ten key questions. J Neurol 2024', 'https://doi.org/10.1007/s00415-023-12168-1'], ['MRI techniques for focal cortical dysplasia: a systematic review. Seizure 2026', 'https://doi.org/10.1016/j.seizure.2026.01.003'], ['Carney et al. Guidelines for severe traumatic brain injury. Neurosurgery 2017', 'https://doi.org/10.1227/NEU.0000000000001432']]}]}]};
