/* Course: headache and facial pain. Classification: ICHD-3 (2018). Sources checked in /work/headache/SOURCES.md. */
(window.COURSES = window.COURSES || {}).headache = {n: 'Headache and facial pain', short: 'Headache', lead: 'Six lectures: how to find the dangerous headache, how migraine works and is treated, the other primary headaches, the headaches that kill or blind, and too much or too little pressure.',
note: 'Diagnosis follows ICHD-3. Treatment follows the 2026 American migraine prevention guideline, NICE, European guidelines and the 2025 Saudi migraine consensus. Drugs, doses and approvals differ by country, so check local guidance before you prescribe.',
units: [
{n: 'Understand', d: 'The history, the red flags and the biology of migraine.', l: [
 {t: 'The headache history and red flags', m: 12, g: ['Take a headache history that gives the diagnosis', 'Use the SNNOOP10 red flags', 'Decide who needs a scan and how fast'],
  s: [
   {h: 'Two kinds of headache', v: {f: 'ha-draw-dark', cap: 'A 14-year-old girl drew her migraine: "Turn off the light and close the door", "Turn down the television".'}, p: `In a **primary** headache the headache is the disease: migraine, tension-type, cluster. The scan is normal.

In a **secondary** headache something else causes it: blood, a clot, infection, pressure, an inflamed artery, a drug.

Most headaches are primary. Your work is to find the few that are not. The history does most of it, because the common headaches have no test.

Ask what the patient **does** in the attack. Lying still in the dark is migraine. Walking up and down is cluster. Carrying on is tension-type.`},
   {h: 'Questions in order', v: {f: 'ha-trig', cap: 'Drawing: skin areas of the trigeminal nerve. Green V1, blue V2, pink V3.'}, p: `1. **How many kinds** of headache do you have? Take each one alone.
2. **How did it begin?** Seconds, hours or weeks to the worst point.
3. **How long** does an attack last, and how many a month?
4. **Where?** Trace it with one finger. Facial pain follows a branch of the [[trigeminal nerve::anat.html#body/cn/tr:CNV]].
5. **What comes with it?** Nausea, light, noise, tears, visual change.
6. **What brings it, what eases it?** Position, cough, effort, touch, fasting, periods.
7. **On how many days** a month do you take a painkiller? Name the products.
8. **Why today?** A change is the most useful warning.

A diary for a few weeks often gives the diagnosis.`, q: {q: 'Which question best separates a bleed from migraine?', o: ['How long until the worst pain?', 'How bad is it on a scale of ten?', 'Does a painkiller help you?', 'Is it on the left or on the right?'], a: 'How long until the worst pain?', w: 'Seconds suggest a bleed or another vascular cause. Severity and relief do not separate them: a bleed can ease with simple drugs.'}},
   {h: 'Red flags: SNNOOP10', v: {f: 'ha-colloid', cap: 'CT: a white colloid cyst (circle) blocks the outlet of the side ventricles. This young woman had swollen discs.'}, p: `| Flag | Think of |
| **S**ystemic signs, fever | Meningitis, encephalitis |
| **N**eoplasm in the history | Metastasis |
| **N**eurological deficit, drowsiness | Stroke, bleed, tumour |
| **O**nset sudden | Subarachnoid haemorrhage, RCVS |
| **O**lder, first headache | Arteritis, tumour, subdural |
| **P** Pattern change | Any growing cause |
| **P** Positional | [[Leak::fig:ha-sih~Low pressure: full pituitary, tight cisterns, swollen veins.]] or raised pressure |
| **P** Precipitated by cough, effort | Chiari, posterior fossa |
| **P** Papilloedema | Tumour, clot, IIH |
| **P** Progressive, untypical | Tumour, subdural |
| **P** Pregnancy, after birth | Clot, pre-eclampsia, RCVS |
| **P** Painful eye with tears or lid signs | Pituitary, cavernous sinus, eye |
| **P** Post-traumatic | Bleeding |
| **P** Pathology of immunity | Infection, lymphoma |
| **P** Painkillers, new drug | Overuse, drug effect |

SNNOOP10 puts "older" at 65. Giant cell arteritis starts at 50, so ask about it from **50**.

One flag alone is weak evidence. In one emergency series about 3% of patients with a flag had a secondary cause. Flags tell you to look, not what you will find.`, tool: {n: 'Try it: red flags', d: 'Tick what a patient tells you. See the causes, the first test and the speed.', h: 'lab.html#headache/flags'}},
   {h: 'Position, cough and effort', v: {f: 'ha-chiari', cap: 'MRI: the lowest part of the cerebellum (arrow) hangs through the skull opening. Chiari 1 malformation.'}, p: `- **Worse lying down or on waking**, with brief greying of vision: raised pressure.
- **Comes on standing, eases lying flat**: low pressure.
- **Seconds of pain with a cough or strain**: image the junction of the skull and neck.
- **First attack during sex or lifting**: treat it as thunderclap. Exclude bleeding and vessel narrowing first.

Migraine can also wake a patient and is worse with movement. This is why the discs decide.`},
   {h: 'Examine in five minutes', v: {f: 'ha-papil', cap: 'Both optic discs are swollen, with flame-shaped haemorrhages. The pressure was raised.'}, p: `1. **Blood pressure**, temperature, pulse.
2. **Alert and thinking clearly?** Neck stiff?
3. **Eyes**: redness, cornea, pupils, lids, movements, fields.
4. [[Both discs::lab.html#headache/pics/papil]].
5. **Temples** and jaw from age 50.
6. Face, arms, legs, gait, reflexes.

! If you have not seen the discs, write "discs not seen" and arrange for someone to see them. Do not write "normal examination".`, q: {q: 'A 30-year-old has daily headache. You cannot see the discs. What is right?', o: ['Arrange a look at the discs today', 'Write that the discs are normal', 'Start a preventive and wait a month', 'Do a lumbar puncture in clinic now'], a: 'Arrange a look at the discs today', w: 'Swollen discs change everything: scan within 24 hours. A lumbar puncture before a scan can be dangerous.'}},
   {h: 'Who needs a scan', v: {f: 'ha-apoplexy', cap: 'MRI without contrast: bright blood inside a pituitary tumour (marked with a ruler). Sudden headache and blurred vision.'}, p: `**No scan:** typical migraine or tension-type headache, long history, normal examination. A scan only to reassure often finds harmless things and starts new worries.

**Scan now (CT, often with CT angiography):** thunderclap, new deficit, drowsiness, seizure, suspected infection of the brain.

**Scan within 24 hours, with the veins:** papilloedema.

**MRI soon:** growing or changed headache, cancer, weak immunity, cough headache, facial pain.

A normal CT does not end a thunderclap history. Think of blood older than 6 hours, the veins, the neck arteries and the pituitary.`}],
  k: ['Most headaches are primary. The history finds the others.', 'Ask how long from nothing to the worst pain.', 'Look at both discs in every new or changed headache.', 'Typical migraine with a normal examination needs no scan.'],
  x: [{q: 'A 58-year-old has his first ever "migraine", growing for five weeks. Examination is normal. Best step?', o: ['ESR, CRP and a brain scan', 'A triptan and review in 3 months', 'Eye test for new glasses', 'Reassure, as examination is normal'], a: 'ESR, CRP and a brain scan', w: 'New after 50 and progressive: two flags. Ask about jaw pain, scalp tenderness and vision.'},
      {q: 'A woman of 27 has had one-sided throbbing attacks with vomiting for nine years, four a year. Discs and examination are normal. She asks for an MRI. You', o: ['Explain why a scan will not help', 'Order the MRI to reassure her', 'Order a CT, as it is faster', 'Order an EEG in its place'], a: 'Explain why a scan will not help', w: 'Stable, typical, normal examination. NICE advises against scanning only to reassure.'},
      {q: 'A man on chemotherapy has a mild new headache for four days and no fever. Best step?', o: ['Brain MRI with contrast this week', 'Paracetamol and review next month', 'Neck physiotherapy for two weeks', 'Sinus X-ray and an antibiotic'], a: 'Brain MRI with contrast this week', w: 'Cancer and weak immunity are both flags. Mild pain does not exclude metastasis or infection, and fever may be absent.'}],
  r: [['Do et al. Red and orange flags for secondary headaches: SNNOOP10. Neurology 2019', 'https://doi.org/10.1212/WNL.0000000000006697'], ['NICE CG150. Headaches in over 12s, updated 2025', 'https://www.nice.org.uk/guidance/cg150'], ['Steiner et al. Aids to management of headache disorders in primary care. J Headache Pain 2019', 'https://doi.org/10.1186/s10194-018-0899-2']]},

 {t: 'Migraine: phases, aura and biology', m: 12, g: ['Describe the phases of an attack', 'Explain aura with one mechanism', 'Separate aura from a TIA'],
  s: [
   {h: 'A common brain disease', v: {f: 'ha-draw-aura', cap: 'Drawing by a girl of eight who has migraine with aura: pain on the left and zigzag lines.'}, p: `Migraine affects about one person in seven worldwide, women more than men (17.6% against 10.5%). It often starts in the teens and is a leading cause of disability in young women. Saudi experts estimate that at least a quarter of people in the Kingdom have it.

It is not "a bad headache". It is a brain that reacts too strongly to change: lost sleep, stress, **fasting**, periods. Between attacks the patient is well.`},
   {h: 'The phases of an attack', v: {f: 'ha-hypo', cap: 'MRI slices with the parts of the hypothalamus coloured (enlarged below). Imaging studies suggest it is active before the pain starts.'}, p: `1. **Before (premonitory):** hours to days. Yawning, food cravings, tiredness, irritability. The hypothalamus seems to be active already. A "trigger" such as chocolate may really be the first craving.
2. **Aura**, in some patients: spreading visual or sensory change, 5 to 60 minutes.
3. **Headache:** 4 to 72 hours, with nausea and with light and noise sensitivity.
4. **After:** tired and slow for a day or so.

The phases overlap. The headache can begin during the aura, or before it.`},
   {h: 'Aura', v: {f: 'ha-gowers', cap: 'Four stages of one aura, drawn by a patient of William Gowers: it moves step by step across half of the visual field.'}, p: `More than 90% of auras are **visual**. A small shimmering spot grows into a [[zigzag arc::fig:ha-airy~Hubert Airy drew his own aura in 1870.]] with a [[blind area::fig:ha-airytext~Airy drew how the blind patch hid the words on a page.]] inside. It moves across **one half of the field in both eyes**, because it comes from the [[visual cortex::anat.html#body/brain/cx:L:Pericalcarine]], not from the eye.

Sensory aura is next: tingling climbs from the hand to the face over minutes. Speech can also fail.

Two features make it aura: it **spreads**, and it has **positive** signs (light, tingling) before the loss.`, q: {q: 'A shimmering arc covers the right half of vision for 20 minutes. It is there with either eye closed. Where does it come from?', o: ['The left visual cortex', 'The right retina', 'The left optic nerve', 'The right visual cortex'], a: 'The left visual cortex', w: 'Present with either eye and on the right side: the left cortex. A change in one eye only would point to the eye or the optic nerve.'}},
   {h: 'What happens in the brain', v: {f: 'ha-csd', cap: 'A real recording from electrodes on a human cortex: the slow wave passes from channel to channel (white arrows). These patients had a brain injury, not migraine.'}, p: `**Aura is a wave.** In cortical spreading depolarisation the neurons of the cortex discharge together and then fall silent. The wave creeps at **2 to 5 mm a minute**, which explains the slow march.

**Pain comes from the trigeminovascular system.** Nerve endings of [[V1::fig:ha-trig~Skin areas of the trigeminal nerve: green V1.]] around the vessels of the meninges release **CGRP** (calcitonin gene-related peptide). CGRP passes on the pain signal and widens vessels. New drugs block CGRP or its receptor.

Upper neck nerves meet V1 in the brainstem, so migraine often hurts in the neck too. That is not proof of a neck disease.`, d: `Does the wave start the pain? In animals it can activate trigeminal pain neurons. But many patients never have aura, the headache may begin first, and drugs that start attacks act mainly outside the brain. The link is not settled.`},
   {h: 'Making the diagnosis', p: `**Migraine without aura (ICHD-3), in short:**

- 5 attacks or more, each **4 to 72 hours** untreated
- Two of four: one-sided, throbbing, moderate or severe, worse with daily movement
- One of two: nausea or vomiting; **both** light and noise sensitivity

**With aura:** 2 attacks or more with a fully reversible aura that has at least three of these: spreads over 5 minutes or more, symptoms follow one another, each lasts 5 to 60 minutes, one-sided, positive, headache with it or within an hour.

**Chronic migraine:** headache on 15 days a month or more for over 3 months, at least 8 of them like migraine.

Three quick questions help in clinic: Do you feel sick? Does light bother you? Does it stop you from working?`, q: {q: 'Pain on both sides, pressing, eight hours, with vomiting. She cannot climb the stairs, and light and noise hurt. Which headache?', o: ['Migraine without aura', 'Tension-type headache', 'Cluster headache', 'Sinus headache'], a: 'Migraine without aura', w: 'Migraine need not be one-sided or throbbing. Worse with movement and disabling, plus vomiting, is enough.'}, tool: {n: 'Try it: which headache?', d: 'Ten practice patients. Start with the first one.', h: 'lab.html#headache/cases/iftar'}},
   {h: 'Aura or TIA?', v: {f: 'ha-fhm', cap: 'Hemiplegic migraine. Left column: dark swollen veins over the left brain on the day of the attack (red arrows). Right column: normal on day 3.'}, p: `| | Aura | TIA |
| Start | Spreads over minutes | All at once |
| Signs | Positive, then loss | Loss only |
| Order | One after another | Together |
| Length | 5 to 60 minutes each | Usually minutes |
| History | Same attacks before | Often the first |

! Treat it as a stroke until shown otherwise if there is weakness, a sudden start, a first aura after 50, an aura longer than an hour, or a change from the usual aura.

Weakness in an aura is **hemiplegic migraine**. It is rare, may run in families, and is a diagnosis for a specialist after stroke has been excluded.`}],
  k: ['Phases: before, aura, headache, after. They overlap.', 'Aura spreads slowly and shows positive signs first.', 'The wave explains aura; CGRP and the trigeminal system explain pain.', 'Sudden loss, weakness or a first aura after 50: exclude stroke.'],
  x: [{q: 'A man of 62 loses the right half of vision within a second. It returns after 15 minutes, without headache. He had migraine at 20. Best view?', o: ['TIA: start stroke tests today', 'Migraine aura without headache', 'Retinal migraine of the right eye', 'Anxiety after the old migraine'], a: 'TIA: start stroke tests today', w: 'Sudden, loss only, late in life. An old history of migraine does not protect him.'},
      {q: 'Tingling climbs from fingers to elbow, then to the lip, over 15 minutes. Then speech is hard, then a headache. What best explains the order?', o: ['A wave moving across the cortex', 'An embolus that breaks into pieces', 'A pinched nerve in the neck', 'A seizure lasting a few seconds'], a: 'A wave moving across the cortex', w: 'The slow march follows the map of the cortex. A seizure marches in seconds.'},
      {q: 'A woman has headache on 18 days a month for six months. Ten of those days are typical migraine. What is it called?', o: ['Chronic migraine', 'Episodic migraine', 'Chronic tension-type headache', 'Status migrainosus'], a: 'Chronic migraine', w: '15 days or more with 8 or more migraine days. Now ask on how many days she takes painkillers.'}],
  r: [['ICHD-3. Cephalalgia 2018', 'https://doi.org/10.1177/0333102417738202'], ['The mysterious link between migraine aura and migraine headache. PLoS Biology 2025', 'https://doi.org/10.1371/journal.pbio.3003168'], ['Weatherall. From "Transient Hemiopsia" to migraine aura. Vision 2021', 'https://doi.org/10.3390/vision5040054']]}]},

{n: 'Treat and tell apart', d: 'Migraine treatment, then the other primary headaches.', l: [
 {t: 'Treating migraine', m: 14, g: ['Treat an attack at home and in the emergency room', 'Choose a preventive for the person in front of you', 'Prescribe safely for women and in Ramadan'],
  s: [
   {h: 'Treat the attack early', v: {f: 'ha-airytext', cap: 'Airy drew how the blind patch of his aura hid the words. A triptan waits until the headache begins.'}, p: `Take the drug **early**, in a full dose, and limit the days.

1. **Simple drug:** ibuprofen 400 to 800 mg or aspirin 900 to 1000 mg. Paracetamol 1 g if these are not possible.
2. **Antiemetic:** metoclopramide 10 mg or domperidone 10 mg. It may also help the stomach absorb the tablet.
3. **Triptan** when the headache starts, not in the aura. NICE advises a triptan **with** an NSAID or paracetamol. If one fails in several attacks, try another. In a comparison of 137 trials eletriptan worked best and naratriptan was among the weakest.
4. Vomiting early: nasal spray or injection.

**No triptan** with angina or after a heart attack, stroke or TIA, nor with peripheral artery disease, uncontrolled blood pressure or hemiplegic migraine.

**No opioids.** They work poorly, sedate and lead to overuse headache. Keep triptans under 10 days a month and simple painkillers under 15.`, q: {q: 'A man of 55 with angina and migraine asks for something stronger than paracetamol. What should you avoid?', o: ['A triptan', 'An antiemetic', 'A quiet dark room', 'A headache diary'], a: 'A triptan', w: 'Triptans narrow arteries, the coronary arteries included. NSAIDs also need care in heart disease, so discuss his options with a specialist.'}},
   {h: 'In the emergency room', v: {f: 'ha-gonus', cap: 'Ultrasound of a greater occipital nerve block: the nerve (yellow arrow), then the needle (green) moving towards it.'}, p: `First ask: is this the **usual** migraine? If not, go back to the red flags.

The 2025 American guideline for the emergency room:

| Offer | Drug |
| First | Prochlorperazine IV, or a [[greater occipital nerve block::fig:ha-gon~Injection points at the back of the head: greater (inner) and lesser (outer) occipital nerve.]] |
| Also good | Metoclopramide IV, ketorolac IV, dexketoprofen IV, sumatriptan SC |
| Do not give | Hydromorphone IV (an opioid) |

Give fluids if the patient is dry. Watch for restlessness or a twisted neck after prochlorperazine or metoclopramide: these are acute drug effects and can be treated.

Before the injection, draw back on the syringe: the nerve runs [[beside the occipital artery::fig:ha-gonanat~The greater occipital nerve and artery at the back of the head.]].

At discharge ask: do you need prevention?`},
   {h: 'Prevention: who and which', v: {f: 'ha-topi', cap: 'Scans of the front of the eye, one week after starting topiramate. Day 1: iris and lens pushed forward in both eyes (arrows). Day 10, drug stopped: normal.'}, p: `**Offer it** with 4 or more migraine days a month, or fewer if attacks disable or drugs fail.

| Drug | Good when | Avoid or watch |
| Propranolol | High blood pressure | Asthma, slow pulse |
| Topiramate | Obesity | Pregnancy, or no safe contraception; slow thinking, stones, **painful blurred eyes** |
| Amitriptyline | Poor sleep, tension-type too | Older people, retention of urine |
| Candesartan | High blood pressure | Pregnancy |
| CGRP drugs | Tablets fail or are not tolerated, or as first choice | Cost, access, few pregnancy data |
| Valproate | Rarely chosen | Women who could become pregnant |

In the 2026 American guideline propranolol is listed for **episodic** migraine only.

Start low, go up slowly, and judge after **8 to 12 weeks at a full dose**. A diary shows the result. Aim for fewer than 4 migraine days a month, not only for "half". After 6 to 12 good months talk about stopping.`, q: {q: 'A woman of 32 with asthma, BMI 34 and 7 migraine days a month plans a pregnancy this year. Which statement is right?', o: ['Topiramate and propranolol both suit her badly', 'Topiramate is best, because of her weight', 'Any drug is fine until she is pregnant', 'Propranolol is best, as it is the oldest'], a: 'Topiramate and propranolol both suit her badly', w: 'Topiramate harms the fetus; propranolol can worsen asthma. Plan with her: drug-free methods first, then specialist advice.'}},
   {h: 'CGRP drugs and botulinum toxin', v: {f: 'ha-botox', cap: 'Drawing: injection points for botulinum toxin in chronic migraine (black dots) and the nerves near them (numbers).'}, p: `**CGRP antibodies:** erenumab blocks the receptor; galcanezumab, fremanezumab and eptinezumab bind CGRP. Given by injection each month or infusion each 3 months. **Atogepant** is a daily tablet that blocks the receptor.

They were made for migraine and are well tolerated. American, European and Saudi experts accept them as a **first** choice; many health systems still ask for failed tablets first.

**Saudi Arabia (2025 consensus):** erenumab, galcanezumab and eptinezumab are approved. Offer prevention from 4 attacks a month or if attacks disable. Review at 2 to 3 months. Consider a pause after 12 months of good control.

**Botulinum toxin** is for **chronic** migraine only. Judge it after 24 weeks.`},
   {h: 'Women: periods, pills, pregnancy', v: {f: 'ha-mrv', cap: 'Why a new headache around birth is not "just migraine". A woman 12 days after birth. A: the sinus along the top is blocked. B: open again after treatment.'}, p: `**Periods.** Attacks from 2 days before to 3 days after the start of bleeding, in two of three cycles. If the usual treatment fails, frovatriptan 2.5 mg twice daily on those days can prevent them.

**Contraception.** Migraine **with aura** and oestrogen each raise the risk of stroke. Avoid combined pills, patches and rings. Progestogen-only methods and IUDs are suitable. Topiramate can weaken pills and the implant, above all over 200 mg a day: an IUD is safer.

**Pregnancy.** Migraine often improves. A new or different headache needs blood pressure, urine and a low threshold for venography.

- Attack: **paracetamol** and rest first. A triptan can be discussed: studies of sumatriptan and others are reassuring. No ergots. NSAIDs only after discussion: avoid them from week 20, never from week 28.
- Prevention: drug-free methods first. **No valproate, no topiramate, no candesartan.** If a drug is needed: nifedipine, or metoprolol or propranolol, with the obstetrician.

! Before you write topiramate or valproate for a woman, ask about pregnancy plans and contraception, and write down the answer.`, q: {q: 'A woman of 24 has migraine with visual aura and asks for the combined pill. You advise', o: ['A progestogen-only method or an IUD', 'The combined pill at a lower dose', 'The combined pill with daily aspirin', 'The combined patch in place of the pill'], a: 'A progestogen-only method or an IUD', w: 'Aura and oestrogen both raise the risk of stroke. A patch or a ring contains oestrogen too.'}},
   {h: 'Fasting and Ramadan', p: `Fasting can start a migraine, and it also causes its own dull headache. In a survey from 14 countries attacks came mostly in the **afternoon before iftar**, and about half eased after it. The first days are the worst. Likely reasons: no caffeine, little water, lost sleep, low glucose.

**A visit in the month before Ramadan:**

- Reduce coffee slowly in the weeks before.
- Plan water between iftar and suhoor, a real suhoor, and fixed sleep.
- Move daily preventives to iftar or suhoor.
- If prevention is due, a monthly CGRP antibody avoids daytime tablets. The Saudi consensus gives fasting as a reason to choose it.
- Agree in advance what to do in a severe attack. The decision to break the fast is the patient's; your part is clear medical advice.

Taking a painkiller before each fasting day is being studied. It is not routine, and daily use can cause overuse headache.`, tool: {n: 'Try it: headache before sunset', d: 'A practice patient in the first week of Ramadan.', h: 'lab.html#headache/cases/iftar'}}],
  k: ['Early, full dose, few days. No opioids.', 'No triptan with artery disease or stroke.', 'Prevention from 4 migraine days a month; judge at 8 to 12 weeks.', 'Topiramate and valproate: ask about pregnancy first.', 'Aura: no oestrogen. Ramadan: plan before it starts.'],
  x: [{q: 'One week after starting topiramate a woman has headache, misty vision and red, painful eyes on both sides. What now?', o: ['Stop topiramate, eye specialist today', 'Double the dose for the migraine', 'Continue and add a triptan', 'Pilocarpine drops and wait at home'], a: 'Stop topiramate, eye specialist today', w: 'Drug-induced angle closure. The mechanism differs from the usual type: pilocarpine and laser iridotomy can make it worse.'},
      {q: 'Known migraine, usual attack, vomiting, in the emergency room for the third time this month. After the attack settles, what matters most?', o: ['Start prevention and a diary', 'Codeine tablets to take home', 'CT of the head this time', 'Admission for observation'], a: 'Start prevention and a diary', w: 'Frequent attacks need prevention. Opioids make the next month worse. Ask about painkiller days.'},
      {q: 'A man has taken propranolol 20 mg daily for two weeks for migraine and says it failed. Best reply?', o: ['Raise the dose and judge after 8 weeks', 'Stop, because it does not work for him', 'Add an opioid for the next bad weeks', 'Change to a new drug every two weeks'], a: 'Raise the dose and judge after 8 weeks', w: 'The dose is too low and the time too short. Check pulse, blood pressure and asthma as you increase it.'}],
  r: [['AAN and AHS. Pharmacologic treatment for migraine prevention in adults. Neurology 2026', 'https://doi.org/10.1212/WNL.0000000000214881'], ['AHS. Acute migraine in the emergency department: 2025 update. Headache 2026', 'https://doi.org/10.1111/head.70016'], ['Migraine management in Saudi Arabia: an expert consensus. Neurosciences (Riyadh) 2025', 'https://doi.org/10.17712/nsj.2025.3.20240118'], ['Fasting-induced headache in Ramadan: a scoping review. Pain Management 2026', 'https://doi.org/10.1080/17581869.2026.2744716']]},

 {t: 'Tension-type, cluster, overuse, trigeminal neuralgia', m: 13, g: ['Recognise the four by time and behaviour', 'Stop a cluster attack', 'Withdraw overused drugs safely', 'Work up trigeminal neuralgia'],
  s: [
   {h: 'Tension-type headache', v: {f: 'ha-draw-tth', cap: 'An 11-year-old girl drew her tension-type headache as a clamp on both sides of the head.'}, p: `The commonest headache, and the plainest: both sides, pressing like a band, mild or moderate, 30 minutes to 7 days. Walking does not make it worse. No vomiting, and not both light and noise sensitivity.

If the "tension headache" sends the patient to bed, it is probably **migraine**.

**Treat:** ibuprofen 400 mg or aspirin 600 to 1000 mg, on no more than 2 days a week. No opioids. Look for poor sleep, stress, low mood and long hours at a screen.

**15 days a month or more** is chronic. First exclude overuse of painkillers and look at the discs. Then exercise, relaxation, and amitriptyline at night.`},
   {h: 'Cluster headache and its relatives', v: {f: 'ha-sunct', cap: 'During an attack: right eye red and watering, lid swollen. This patient has SUNCT; cluster gives the same signs.'}, p: `Severe pain round **one** eye with signs on the same side: tears, red eye, blocked nose, swollen or drooping lid, small pupil. The patient is **restless**. Together these are the trigeminal autonomic cephalalgias (TACs). Length and number tell them apart:

| Type | One attack | A day |
| Cluster | 15 to 180 minutes | 1 every other day to 8 |
| Paroxysmal hemicrania | 2 to 30 minutes | More than 5 |
| SUNCT, SUNA | 1 to 600 seconds | At least 1, often dozens |
| Hemicrania continua | Never stops, with peaks | All day |

Cluster comes in **bouts** of weeks or months, often in the same season, and wakes the patient at the same hour. The [[hypothalamus::fig:ha-hypo~The hypothalamus, coloured, on four MRI slices.]] is the likely clock.

Paroxysmal hemicrania and hemicrania continua stop fully with **indomethacin**. That test makes the diagnosis.

MRI if the pattern is untypical, chronic, resistant or new after 40, or if a sign remains between attacks. A constant pain with a [[Horner sign::fig:ha-horner~Left Horner syndrome in carotid dissection.]] is dissection until excluded.`, q: {q: 'Eleven attacks a day round the left eye, each 15 minutes, with tears. Which drug proves the diagnosis?', o: ['Indomethacin', 'Verapamil', 'Carbamazepine', 'Sumatriptan tablets'], a: 'Indomethacin', w: 'Short and many: paroxysmal hemicrania. It answers completely to indomethacin. Protect the stomach.'}},
   {h: 'Stop the attack, stop the bout', v: {f: 'ha-gon', cap: 'Drawing: a greater occipital nerve block (inner needle) can bridge the first weeks of a cluster bout.'}, p: `**The attack**

- **Oxygen 100%, at least 12 L a minute**, through a non-rebreathing mask, sitting up, for 15 minutes. In a trial 78% were pain-free or much better.
- **Sumatriptan 6 mg SC**. Nasal spray is second best. Tablets are too slow.
- Paracetamol and opioids do not help.

**The bout**

- **Verapamil**, from 240 mg a day, raised step by step with **ECGs**, because it can block conduction in the heart.
- **Bridge** for the first weeks: a short course of prednisone, or an occipital nerve block.
- Others: lithium, topiramate, and galcanezumab for the episodic form.

! The pain is among the worst there is. Ask directly about thoughts of suicide, and do not send the patient home without a treatment for tonight.`},
   {h: 'Medication-overuse headache', p: `Headache on **15 days a month or more**, in a person with an old headache, after more than 3 months of:

| Drug | Days a month |
| Triptan, opioid, ergot, combined tablets | 10 or more |
| Paracetamol, NSAID | 15 or more |

People with migraine who take painkillers for a bad back can get it too.

**Treat both at once:**

1. **Explain.** The tablets have made the brain more sensitive.
2. **Stop.** NICE advises stopping at once, for at least a month. The first days are worse. Long-term strong opioids need a specialist plan.
3. **Prevent.** Start a preventive at the same time. Stopping plus prevention cut headache by about 12 days a month in a Danish trial.
4. **Review** at 4 to 8 weeks with a diary.`, q: {q: 'For six months a migraine patient has taken a triptan on 12 days a month and ibuprofen on 4. She has headache on 20 days a month. Is this overuse?', o: ['Yes, the triptan limit is 10 days', 'No, the limit is 15 days for all', 'No, as triptans are for migraine', 'Only if the dose is also high'], a: 'Yes, the triptan limit is 10 days', w: 'Count days, not tablets. The limit is lower for triptans, opioids and combined products.'}},
   {h: 'Trigeminal neuralgia', v: {f: 'ha-tnmri', cap: 'MRI: an artery (SCA) touches and dents the right trigeminal nerve (CN5, left of the picture) in a woman with right-sided pain.'}, p: `**Electric shocks in the face**, a second to 2 minutes, on one side, in V2 or V3 more than V1. Light touch, chewing, talking, washing or a cold wind starts them. Between shocks there is usually no pain. Many patients have lost healthy teeth.

- **Classical:** an artery presses on the nerve and changes its shape.
- **Secondary:** multiple sclerosis or a tumour.
- **Idiopathic:** nothing found.

**Everyone needs an MRI.** Contact with an artery is common in healthy people, so it does not make the diagnosis. Under 40, on both sides, or with numbness: think of MS or a tumour.

Burning pain that never stops, with a [[rash on the forehead::fig:ha-zoster~Herpes zoster in the area of V1 on the left.]], is zoster.`},
   {h: 'Treating trigeminal neuralgia', v: {f: 'ha-tnop', cap: 'Surgery seen through an endoscope. Left: a loop of artery (SCA) on the nerve. Right: the loop has been moved away.'}, p: `**First choice: carbamazepine** (start 100 mg twice daily, go up slowly) or oxcarbazepine. A clear early response supports the diagnosis.

Watch for **low sodium**, drowsiness, unsteadiness, **rash**, low blood counts and weaker contraceptive pills. A rash with fever or sore mouth: stop and see the patient the same day. In people with South, East or Southeast Asian ancestry, test for **HLA-B*15:02** first: carriers can get a deadly skin reaction.

If not enough: add lamotrigine, gabapentin, pregabalin or baclofen.

**A patient who cannot eat or drink** needs hospital: fluids and IV fosphenytoin or lidocaine with heart monitoring.

**Surgery** when drugs fail or are not tolerated. **Microvascular decompression** moves the artery away and is first choice in the classical type. If no artery is found, a procedure on the nerve itself is preferred; the price is some numbness.`}],
  k: ['Tension-type does not stop life. Migraine does.', 'Cluster: one eye, restless, 15 to 180 minutes. Oxygen at 12 L and sumatriptan SC.', 'Many short attacks: try indomethacin.', 'Overuse: count days, stop, prevent.', 'Facial shocks: MRI for all, carbamazepine first.'],
  x: [{q: 'A man of 34 paces the room with pain behind one eye. The nurse gives oxygen at 3 L by nasal prongs. It does not help. Best next step?', o: ['Oxygen 12 L by non-rebreathing mask', 'Codeine with paracetamol by mouth', 'An oral triptan with some water', 'Lie him flat in a dark room'], a: 'Oxygen 12 L by non-rebreathing mask', w: 'Flow and mask decide. Sumatriptan 6 mg SC is the other choice if his arteries are healthy.'},
      {q: 'Shocks in both cheeks and a numb chin in a woman of 29. What do you fear most?', o: ['Multiple sclerosis', 'Dental abscess', 'Cluster headache', 'Tension-type headache'], a: 'Multiple sclerosis', w: 'Young, both sides and loss of feeling are not typical of the classical type. MRI of the brain, with the trigeminal nerves.'},
      {q: 'Verapamil 480 mg has stopped a cluster bout. The ECG now shows a longer PR interval. What do you do?', o: ['Hold the increase, discuss with cardiology', 'Raise the dose, as the bout has stopped', 'Ignore it, as verapamil slows the pulse', 'Add propranolol to protect the heart'], a: 'Hold the increase, discuss with cardiology', w: 'Verapamil can lead to heart block. Adding a beta blocker makes that more likely.'}],
  r: [['May et al. EAN guidelines on the treatment of cluster headache. Eur J Neurol 2023', 'https://doi.org/10.1111/ene.15956'], ['EAN guideline on trigeminal neuralgia. Eur J Neurol 2019', 'https://doi.org/10.1111/ene.13950'], ['Danish Headache Society. Diagnosis and treatment of headache disorders and facial pain. 2021', 'https://doi.org/10.1186/s10194-021-01228-4'], ['Comparison of 3 treatment strategies for medication overuse headache. JAMA Neurology 2020', 'https://doi.org/10.1001/jamaneurol.2020.1179']]}]},

{n: 'Emergencies and pressure', d: 'Do not miss these.', l: [
 {t: 'Headaches that kill or blind', m: 14, g: ['Work up a thunderclap headache', 'Recognise venous clot, dissection and RCVS', 'Save the second eye in giant cell arteritis', 'Recognise angle closure at the bedside'],
  s: [
   {h: 'Thunderclap', v: {f: 'ha-sah', cap: 'CT without contrast: white blood in the cisterns at the base (A) and in the fissures between the lobes (B).'}, p: `**Worst pain within one minute.** Subarachnoid haemorrhage until excluded.

1. **CT now.** Write down the hour the pain began.
2. Within **6 hours**, on a modern scanner, read by an expert, with an alert patient and a normal examination: a negative CT makes a bleed very unlikely. In daily practice it still missed about 1 in 20, so the story counts.
3. After 6 hours, or if anything does not fit: **lumbar puncture**. British advice: at least 12 hours after the start, when old blood colours the fluid.
4. **CT angiography**, and venography, if the cause is still open.

The **Ottawa rule** helps in alert patients with no deficit whose pain peaked within an hour. Test if any one is present: age 40 or over, neck pain or stiffness, witnessed loss of consciousness, start during effort, thunderclap, or limited neck bending. It misses very few, but most people who test positive have no bleed.

Treatment (coil or clip, nimodipine, the dangers day by day) is in the **stroke course, lecture 8**. Tap to see [[an aneurysm and later spasm::fig:spasm~An aneurysm (A, B) and later narrowing of the artery from vasospasm (C, arrow).]].`, q: {q: 'Thunderclap headache 14 hours ago. CT is negative and he feels better. Next?', o: ['Lumbar puncture', 'Home with ibuprofen', 'Triptan as a test', 'CT again in a week'], a: 'Lumbar puncture', w: 'After 6 hours a normal CT is not enough. Feeling better does not exclude a bleed.'}},
   {h: 'RCVS: thunderclap again and again', v: {f: 'ha-rcvs', cap: 'MR angiograms. A: five years before. B: at onset, many narrow segments (yellow). C: one month later, partly better (blue).'}, p: `**Reversible cerebral vasoconstriction syndrome.** Arteries tighten in many places and open again within 3 months. **Thunderclap headaches return over 1 to 3 weeks**, each lasting hours. This repeat is the clue.

**Triggers:** the first weeks after birth, cannabis, decongestants, triptans, SSRIs, sex, effort.

The first CT is normal in more than half, and the first angiogram can be normal too: **repeat it after 1 to 2 weeks**. Some have a little blood over the surface of the brain, a stroke or a bleed.

**Treat:** stop the trigger, rest, simple pain relief, avoid high and low blood pressure. Nimodipine is often given; proof is weak. **No triptans.** **No steroids**: patients given them did worse, so do not mistake RCVS for vasculitis.`},
   {h: 'Clot in the veins', v: {f: 'ha-delta', cap: 'CT venogram: contrast runs round a dark clot in the sagittal sinus (arrows). The empty delta sign.'}, p: `Headache that **grows over days**, worse lying down. Then swollen discs, a seizure, weakness or drowsiness. It can also start as a thunderclap or look like intracranial hypertension.

**Who:** women on oestrogen pills, pregnancy and the weeks after birth, clotting disorders, dehydration, infection of ear or face, cancer, Behçet disease.

Plain CT may show a [[white sinus::fig:ha-cord~CT without contrast: fresh clot makes the sagittal sinus white (arrows).]] or nothing at all. Ask for **CT or MR venography** by name.

**Treat with heparin, even if there is some blood in the brain**, then an oral anticoagulant. Treat seizures. Protect sight. Catheter treatment is for severe cases that get worse: see [[a sinus reopened::fig:ha-mrv~MR venogram. A: sagittal sinus missing. B: open again after catheter treatment.]]. More in the **stroke course, lecture 6**.`, q: {q: 'Headache for six days, two weeks after birth, on both sides, worse lying down. CT is normal. Next?', o: ['Venography', 'Reassurance', 'A triptan', 'Sinus X-ray'], a: 'Venography', w: 'A normal plain CT does not exclude venous thrombosis. Also check blood pressure and urine for pre-eclampsia.'}},
   {h: 'Dissection of a neck artery', v: {f: 'ha-crescent', cap: 'MRI at the skull base. On the right side of the picture, the left carotid has a bright crescent of blood in its wall.'}, p: `Blood enters the wall of the carotid or vertebral artery and narrows it. A major cause of stroke in young adults. Sometimes a small injury came first: sport, a fall, a sudden turn of the neck.

- **Pain:** new, constant, one-sided, in the neck, jaw, face or back of the head.
- **Carotid:** [[Horner syndrome::fig:ha-horner~Left Horner syndrome: small pupil and slight droop.]], because sympathetic fibres run on the artery. See the [[carotid syndrome::stroke.html#syndromes/cad]].
- **Vertebral:** neck pain, then vertigo, double vision, unsteadiness.

**CT or MR angiography of neck and head, the same day.** Fat-suppressed MRI shows the [[crescent::fig:ha-crescent2~Bright crescent of blood in the wall of the left vertebral artery (arrow).]].

**Treat:** an antiplatelet or an anticoagulant for at least 3 to 6 months, chosen for the patient. Acute stroke is treated as usual, thrombolysis included.`},
   {h: 'Giant cell arteritis', v: {f: 'ha-aion', cap: 'Left disc of a 77-year-old: pale and swollen, with a cotton wool spot beside it. The arteries of the disc are blocked.'}, p: `Age **50 or over**. A new headache, plus any of these:

- **Jaw pain on chewing** that eases with rest: the most useful symptom
- Tender scalp; a thick or tender temporal artery with a weak pulse
- Shoulder stiffness, fever, weight loss
- **Vision that goes for minutes and returns, double vision, or sudden loss**

ESR, CRP and platelets are usually high. An ESR under 40 makes it less likely but does not exclude it.

! Steroid first, tests after. Without treatment the second eye often follows within a week. If you think of it seriously, start the steroid **today**.

| Situation | Start (British and European advice) |
| No visual symptoms | Prednisolone 40 to 60 mg a day |
| Visual loss, even brief | Methylprednisolone 500 mg to 1 g IV a day, up to 3 days, then oral |

If IV is not at hand, give the oral dose now. Refer within 24 hours. **Ultrasound first**, within days: look for the [[halo::fig:ha-halo~Dark ring of swollen wall round the lumen of a temporal artery.]]. A [[biopsy::fig:ha-gcahisto~Temporal artery biopsy: inflamed wall, channel almost closed.]] stays useful for some weeks.

Taper over 12 to 18 months. Protect bone and stomach; check glucose. **Tocilizumab or upadacitinib** spare steroids in selected patients.`, q: {q: 'A woman of 71 has jaw claudication and went blind in one eye for five minutes. It is Thursday evening; ultrasound is possible on Sunday. You', o: ['Start IV methylprednisolone tonight', 'Wait for ultrasound, then decide', 'Give aspirin until the ultrasound', 'Start prednisolone 10 mg a day'], a: 'Start IV methylprednisolone tonight', w: 'Lost sight rarely returns. A few days of steroid do not usually hide the disease on ultrasound or biopsy.'}},
   {h: 'Acute angle closure', v: {f: 'ha-acg', cap: 'Hazy cornea, mid-size pupil, and almost no space between cornea and iris in the slit of light. Eye pressure 57 mmHg.'}, p: `The drain of the eye closes and the pressure jumps. The patient may say only "headache and vomiting".

**Look:** red eye, **hazy cornea**, pupil **mid-size and fixed**, misty vision, coloured rings round lights. The eye feels hard. Usually over 50, long-sighted, often in the dark or after a cold remedy, antihistamine or antidepressant.

**Do:** eye specialist now. Acetazolamide 500 mg (check kidneys, liver, sulfonamide allergy, sickle cell disease), pressure-lowering drops such as timolol (not in asthma or heart block), pain relief, an antiemetic. Then a **laser hole** in the iris. The other eye needs an examination and is usually treated too.

**Do not** give drops that widen the pupil.

Both eyes in a young person on **topiramate** is a different mechanism: stop the drug, and no pilocarpine or laser.`, tool: {n: 'Try it: name the picture', d: 'Discs, eyes and scans from this lecture as a test.', h: 'lab.html#headache/pics/test'}}],
  k: ['Thunderclap: CT; lumbar puncture if late; then look at arteries and veins.', 'Thunderclap that returns over days: RCVS. No triptans.', 'Growing headache in pregnancy or after birth: venography.', 'Neck pain with a Horner sign: angiography today.', 'Jaw claudication or visual loss after 50: steroid today.', 'Headache with vomiting: look at the eye.'],
  x: [{q: 'A woman of 38 has three thunderclap headaches in eight days while taking a decongestant. CT and the first CT angiogram are normal. Best view?', o: ['RCVS possible; repeat the vessels', 'Primary headache; start a triptan', 'Vasculitis; start high-dose steroids', 'Bleeding excluded; no more tests'], a: 'RCVS possible; repeat the vessels', w: 'The narrowing may show only after 1 to 2 weeks. Stop the decongestant. Triptans can worsen it. Lumbar puncture belongs to the first work-up.'},
      {q: 'A man of 68 on prednisolone 50 mg for giant cell arteritis has new grey vision in one eye this morning. You', o: ['Same-day IV steroid and eye specialist', 'Wait for the clinic on Monday', 'Reduce the steroid, as it harms the eye', 'Order new glasses and check glucose'], a: 'Same-day IV steroid and eye specialist', w: 'Vision can still be lost in the first days of treatment. Treat it as an emergency.'},
      {q: 'Which patient can go home after a normal CT for sudden headache?', o: ['Scanned at 3 hours, alert, normal, expert reading', 'Scanned at 20 hours, alert, pain now settled', 'Scanned at 4 hours, with a stiff neck and a faint', 'Scanned at 2 hours, ten days after giving birth'], a: 'Scanned at 3 hours, alert, normal, expert reading', w: 'The 6-hour rule needs all its conditions. Late scans need a lumbar puncture, a stiff neck with a faint needs more tests, and after birth you must look at the veins.'}],
  r: [['2025 EULAR recommendations: polymyalgia rheumatica and large vessel vasculitis. Ann Rheum Dis 2026', 'https://doi.org/10.1016/j.ard.2026.06.009'], ['BSR guideline on giant cell arteritis. Rheumatology 2020', 'https://doi.org/10.1093/rheumatology/kez672'], ['Perry et al. Ottawa SAH rule and 6-hour CT rule in practice. Stroke 2020', 'https://doi.org/10.1161/STROKEAHA.119.026969'], ['AHA statement: cerebral venous thrombosis. Stroke 2024', 'https://doi.org/10.1161/STR.0000000000000456']]},

 {t: 'Pressure headaches', m: 12, g: ['Act on papilloedema in the right order', 'Diagnose and treat idiopathic intracranial hypertension', 'Recognise and treat a CSF leak'],
  s: [
   {h: 'Swollen discs: the first day', v: {f: 'ha-tss', cap: 'MR venogram from two directions: both transverse sinuses are narrow (red brackets).'}, p: `**Papilloedema** means discs swollen by raised pressure, on both sides as a rule. Sight can be normal at first.

1. **Blood pressure.** Very high pressure can swell the discs.
2. **Sight:** acuity, colour, fields, pupils. This sets the speed.
3. **MRI within 24 hours**; CT if MRI is not available.
4. **Venography within 24 hours.** A clot looks the same from outside.
5. No mass and no clot: **lumbar puncture**, lying on the side, legs relaxed and straight. Measure the pressure, then send cells, protein and glucose.
6. **Blood count:** anaemia can cause it.

Common false alarms are small crowded discs and drusen. If unsure, ask an eye specialist before the lumbar puncture.`, q: {q: 'Swollen discs, normal plain CT. What is missing before the lumbar puncture?', o: ['Venography', 'A carotid ultrasound', 'An EEG', 'A trial of acetazolamide'], a: 'Venography', w: 'Venous thrombosis can hide on a plain CT and needs heparin, not weight loss.'}},
   {h: 'Idiopathic intracranial hypertension', v: {f: 'ha-globe', cap: 'MRI of the orbits: wide fluid sleeves round the optic nerves and a flat back of the eyeball. (Ignore "9mm": it marks another scan.)'}, p: `Mostly **young women with recent weight gain**. Headache that may look exactly like migraine, brief blackouts of vision on bending, a whooshing in time with the pulse, sideways double vision from a sixth nerve palsy.

**Diagnosis:** papilloedema, normal examination except the sixth nerve, normal brain and open veins, normal CSF, and an opening pressure **over 25 cm CSF**. One number alone does not make it.

**MRI hints:** [[partly empty sella::fig:ha-sella~The pituitary (arrow) lies flat against the floor.]], wide nerve sleeves, flat eyeball, narrow transverse sinuses. None is proof, and they are seen in healthy people.

**Look for a cause to remove:** tetracyclines (doxycycline, minocycline), vitamin A and **isotretinoin**, stopping steroids, growth hormone, lithium, anaemia, sleep apnoea. Men, children, older or slim patients need a wider search.`, tool: {n: 'Try it: whooshing in the ears', d: 'A practice patient from first visit to treatment.', h: 'lab.html#headache/cases/acne'}},
   {h: 'Treat the disease, the eyes, the headache', v: {f: 'ha-papilafter', cap: 'The discs of a woman with this condition three months after treatment began: edges clear, haemorrhages gone.'}, p: `**1. The disease: weight loss.** The only treatment that changes it. Up to 15% may be needed. Speak with respect, and offer real help. In a trial, surgery for obesity lowered the pressure more than a weight programme. Drugs of the GLP-1 group look promising in small studies.

**2. The eyes.** Visual **fields** and discs at regular visits.

- Mild loss: **acetazolamide**, from 250 to 500 mg twice daily, raised slowly. Warn about tingling, taste change and tiredness. In a trial it helped the fields a little more than diet alone.
- **Sight falling over days: an emergency.** Admit. CSF shunt, or opening the sleeve of the nerve, within days; a lumbar drain can hold the pressure until then. Late treatment can end in [[optic atrophy::fig:ha-atrophy~White discs with sharp edges. Here the cause was a venous clot.]].

**3. The headache.** It often goes on after the pressure is normal. Treat its type, usually migraine, and stop painkiller overuse. Topiramate can help, but **not in pregnancy**. A shunt only for headache is generally not advised, nor are repeated lumbar punctures.

No long steroid courses: they add weight.`, q: {q: 'Known intracranial hypertension. Vision has fallen from 6/6 to 6/24 in five days. What does she need?', o: ['Admission and surgery to lower the pressure', 'A higher dose of topiramate and review in a month', 'A stricter diet and a visit in six weeks', 'Codeine for pain and new glasses'], a: 'Admission and surgery to lower the pressure', w: 'Fast loss of sight is the emergency of this disease. Weight loss is right, but too slow for today. Repeat the venography too.'}},
   {h: 'Low pressure: the leak', v: {f: 'ha-sih', cap: 'MRI with contrast: full pituitary (orange), tight space before the brainstem (blue), swollen veins (green).'}, p: `CSF leaks, the brain loses its float and sags. Headache comes **within 2 hours of standing** and eases by more than half on lying flat. Also neck pain, muffled hearing, nausea.

**After a needle:** post-dural puncture headache, within 5 days of a lumbar puncture, spinal or epidural.

**With no needle:** **spontaneous intracranial hypotension**, from a small tear or an abnormal link between CSF and a vein in the spine. It can be missed for months, because CT is often normal.

**MRI of the brain with contrast and of the whole spine.** Look for:

- [[thick, even, bright dura::fig:ha-sihdura~Smooth bright dura round the whole brain (arrow).]]
- sagging brainstem, full pituitary, swollen veins
- thin subdural collections

A normal MRI does not exclude it. Later in the illness the link with standing may fade.`},
   {h: 'Close the leak', v: {f: 'ha-sihleak', cap: 'CT with contrast in the CSF, at T8: contrast escapes through a hole in the dura (orange arrow). Blue: contrast in the sac.'}, p: `1. **Rest and fluids**, caffeine if it helps, for **2 weeks at most**.
2. **Epidural blood patch:** the patient's own blood is injected into the epidural space. It can be done without knowing the site.
3. Not better: repeat after 2 to 4 weeks, then **myelography** to find the hole, and a targeted patch or surgery.

After a patch some patients get the opposite headache, worse lying down, from **rebound** high pressure. Tell them before.

**Dangers:** a [[subdural haematoma::lab.html#trauma/ct]] that presses on the brain, or a venous clot. New drowsiness, seizure or a change in the pattern: scan the same day. Treating the leak is part of treating both.`, q: {q: 'A man of 44 has a thin subdural collection on both sides, no injury, and headache on standing. What should you look for?', o: ['A CSF leak in the spine', 'A bleeding brain tumour', 'A drug that thins the blood only', 'An old skull fracture'], a: 'A CSF leak in the spine', w: 'Sagging pulls on the veins and draws fluid into the space. Draining the collection alone can fail if the leak stays open.'}},
   {h: 'High or low?', v: {f: 'ha-sihdura', cap: 'Low pressure: a smooth bright line of dura round the whole brain (arrow), MRI with contrast.'}, p: `| | High pressure | Low pressure |
| Worse | Lying, bending, coughing | Standing |
| Eyes | Swollen discs, blackouts, sixth nerve | Discs normal; sixth nerve possible |
| Ears | Whooshing with the pulse | Muffled, ringing |
| MRI | Empty sella, flat eyeball | Bright dura, full pituitary, sagging |
| Treat | Cause, weight, acetazolamide, protect sight | Rest, then blood patch |

Acetazolamide in a leak, or a blood patch in high pressure, is the wrong direction. When the two are mixed up, start again from the position and the discs.`}],
  k: ['Swollen discs: blood pressure, MRI and veins within 24 hours, then lumbar puncture.', 'Intracranial hypertension: weight, visual fields, acetazolamide. Fast loss of sight is an emergency.', 'Ask about doxycycline and isotretinoin.', 'Headache on standing: MRI brain with contrast and whole spine; blood patch within weeks.'],
  x: [{q: 'A slim man of 52 has headache and swollen discs. MRI of the brain is reported normal. Best step?', o: ['Venography and a wider search for a cause', 'Diet, as this is the idiopathic type', 'Topiramate, as it is probably migraine', 'Review the discs again in six months'], a: 'Venography and a wider search for a cause', w: 'He is not the usual patient. Think of a venous clot, drugs, anaemia, sleep apnoea and disease of the meninges.'},
      {q: 'Two days after a lumbar puncture a student has headache only when upright. No fever, normal examination. First step?', o: ['Rest, fluids, simple pain relief, and review', 'MRI of the whole spine as an emergency', 'Another lumbar puncture to check the pressure', 'Acetazolamide until the headache goes'], a: 'Rest, fluids, simple pain relief, and review', w: 'Typical post-dural puncture headache. If it stays severe or lasts, offer a blood patch. Fever, drowsiness or loss of the link with standing would change the plan.'},
      {q: 'A woman with intracranial hypertension on acetazolamide tells you she is ten weeks pregnant. Vision is stable. You', o: ['Review the drug with eye and obstetric teams now', 'Change her from acetazolamide to topiramate', 'Stop all visits until after the birth', 'Double the dose to protect the sight'], a: 'Review the drug with eye and obstetric teams now', w: 'Safety data are limited, so weigh need against risk. Topiramate must not be used. Visual checks go on through pregnancy.'}],
  r: [['Mollan et al. IIH: consensus guidelines on management. JNNP 2018', 'https://doi.org/10.1136/jnnp-2017-317440'], ['Consensus guideline: spontaneous intracranial hypotension. JNNP 2023', 'https://doi.org/10.1136/jnnp-2023-331166'], ['Acetazolamide in IIH with mild visual loss (IIHTT). JAMA 2014', 'https://doi.org/10.1001/jama.2014.3312'], ['Bariatric surgery or community weight management in IIH. JAMA Neurology 2021', 'https://doi.org/10.1001/jamaneurol.2021.0659']]}]}
]};
