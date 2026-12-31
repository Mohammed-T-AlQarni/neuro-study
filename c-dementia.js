/* Course: dementia and delirium. Guidelines: NICE CG103 (2023) and NG97, DLB consensus 2017, Alzheimer's Association 2024, CDC criteria for CJD. */
(window.COURSES = window.COURSES || {}).dementia = {n: 'Dementia and delirium', short: 'Dementia', lead: 'Six lectures: test thinking at the bedside, catch delirium, tell the dementias apart, find the ones you can treat, and look after the patient and the family.',
note: 'Follows NICE guidance on delirium (CG103, updated 2023) and dementia (NG97), and published criteria for each disease. Drug approvals and rules on driving and consent differ by country and change, so check local guidance.',
units: [
{n: 'Understand', d: 'Normal ageing, and how to test thinking.', l: [
 {t: 'Memory and thinking at the bedside', m: 12, g: ['Separate normal ageing, mild cognitive impairment and dementia', 'Take a history that finds the first symptom', 'Test each part of thinking and say where it lives'],
  s: [
   {h: 'Ageing, mild impairment or dementia', v: {f: 'dm-clockpca', cap: 'A clock drawn by a woman whose dementia began with vision and space. Her MMSE was 21 of 30.'}, p: `The question is not only "how is the memory?" but "**can this person still run daily life alone?**"

| State | Thinking | Daily life |
| Normal ageing | Slower; a name comes back later | Unchanged |
| Mild cognitive impairment | Worse than before, and tests show it | Independent, perhaps with more effort |
| Dementia | Clear decline in one or more areas | Needs help: money, medicines, cooking, later washing |

**Mild cognitive impairment** is found in about 15% of people over 50, more with age. Over about five years, roughly 4 in 10 people seen in clinics develop dementia. In studies of the general population it is about 1 in 4, and a similar number return to normal. So follow them up.

Dementia is a **syndrome**. Always go on to ask which disease causes it.`, q: {q: 'A man of 76 scores below normal on memory tests. He pays his bills, drives and cooks as before. He has', o: ['Mild cognitive impairment', 'Mild dementia', 'Normal ageing', 'Delirium'], a: 'Mild cognitive impairment', w: 'The decline is measurable but he is independent. Look for causes you can treat and see him again.'}},
   {h: 'The history: ask someone else too', v: {f: 'dm-mta0', cap: 'MRI cut like a headband. The hippocampi, low in each temporal lobe, are full in this study participant.'}, p: `See the patient, then speak with someone who knows them well. Patients with early dementia often do not notice the change.

1. **What came first?** Memory, words, vision, behaviour or walking. The first symptom points to the disease.
2. **How fast?** Hours to days is delirium. Weeks to months is an urgent search. Years is usual for degenerative disease.
3. **What can they no longer do?** Ask about money, medicines, cooking, driving, getting lost.
4. **Sleep, visions, mood, falls, bladder.**
5. **All medicines**, including those without a prescription.

New memories need the [[hippocampus::anat.html#body/deep/dp:hippocampus_L]]. When it is [[badly shrunken::lab.html#dementia/pics/mta4]], the person asks the same question again because the answer was never stored.`},
   {h: 'Test by part of the brain', v: {f: 'dm-pentpre', cap: 'Copies by a woman with a large midline cyst pressing mainly on the parietal lobes. The pentagons and the cube are bent.'}, p: `| Test | What to do | Main place |
| Attention | Months backwards | Whole network; fails first in delirium |
| Memory | Three words, ask again after a few minutes | [[Hippocampus::anat.html#body/deep/dp:hippocampus_L]] |
| Language | Name objects, repeat a sentence, follow an order | [[Left temporal and frontal::anat.html#body/brain/cx:L:Superior Temporal]] |
| Space | Copy pentagons, draw a clock | [[Parietal lobes::anat.html#body/brain/cx:R:Inferior Parietal]] |
| Planning | Words starting with one letter in one minute | [[Frontal lobes::anat.html#body/brain/cx:L:Rostral Middle Frontal]] |

! Test attention **first**. If the patient cannot hold attention, the other tests mean little, and you should think of delirium.

If a hint brings the word back, storage is working and retrieval is slow. If hints do not help, the memory was not stored.`, q: {q: 'A woman recalls none of three words. With the hint "a fruit" she still cannot say or recognise "apple". This suggests a problem in the', o: ['Hippocampus', 'Occipital lobe', 'Cerebellum', 'Motor cortex'], a: 'Hippocampus', w: 'The word was not stored. In frontal or subcortical disease hints usually help.'}},
   {h: 'Short tests and their limits', v: {f: 'dm-clock2', cap: 'Four clocks rated as failed in a memory clinic study, from no hands at all to no clock at all.'}, p: `Use one test that you know well. The **Mini-Cog** takes a few minutes: three words to remember (0 to 3 points) and a clock (0 or 2 points). [[These two clocks::fig:dm-clock1~Two clocks rated as passed in the same study.]] would pass. A total of **0 to 2** makes cognitive impairment likely; **3 to 5** makes it unlikely.

A score is not a diagnosis:

- **Schooling and language** change it. In a study of 134 older Arab adults in Qatar, 62% had never been to school. The Arabic MMSE-2 and Mini-Cog together found only 71% of those with dementia.
- **Poor hearing or sight** lowers it.
- **A normal score does not exclude dementia.** The woman who drew [[these pentagons::fig:dm-pentpre~MMSE 28 of 30, but she lost her way on known roads.]] scored 28 of 30. After surgery [[her drawings recovered::fig:dm-pentpost~The same woman, three months after the cyst was opened.]].

Keep the paper in the file. The change over time tells you more than one number.`},
   {h: 'What can look like dementia', v: {f: 'dm-mening', cap: 'A frontal meningioma that looked like a mood and thinking disorder. Top: before surgery. Bottom: after.'}, p: `Look for these before you name a disease:

- **Delirium**: sudden and fluctuating (next lecture)
- **Depression**: low mood, "I don't know" answers, early waking
- **Medicines**: drugs with anticholinergic effect, sedatives, opioids
- **Hearing or sight loss**
- **B12 deficiency, thyroid disease**
- **A structural lesion**: tumour, subdural haematoma, hydrocephalus

These may also sit **on top of** a real dementia and make it worse. Treat them in either case.`},
   {h: 'Risk that can be changed', v: {f: 'dm-fazpv', cap: 'White matter damage from small vessel disease, grades 1 to 3. Vascular risk harms thinking.'}, p: `The 2024 Lancet Commission linked about **45%** of dementia in the world to 14 risk factors.

- **Early life**: less education
- **Midlife**: hearing loss, high LDL cholesterol, high blood pressure, diabetes, smoking, obesity, inactivity, depression, head injury, excess alcohol
- **Late life**: social isolation, air pollution, untreated sight loss

Hearing loss and LDL cholesterol are the largest, about 7% each. This describes populations. It does not promise that one person will be protected.

In the SPRINT MIND trial a systolic target under 120 mmHg gave fewer cases of mild cognitive impairment than a target under 140. The fall in dementia itself was not statistically certain.

**In Saudi Arabia**, studies put dementia at about 4 to 6% of people aged 60 and over, with diabetes and hypertension as the most consistent risk factors.`}],
  k: ['Dementia means decline plus loss of independence.', 'Ask a relative what came first and how fast.', 'Test attention first.', 'A normal score does not exclude dementia; low schooling can lower a normal person\'s score.', 'Treat hearing, blood pressure, cholesterol and diabetes.'],
  x: [{q: 'A woman of 79 forgets a name at a wedding and remembers it at home. She runs her house alone and tests are normal. Best advice', o: ['This is normal ageing; look after hearing and blood pressure', 'This is mild cognitive impairment; start donepezil', 'This is early dementia; stop driving', 'This is delirium; go to the emergency room'], a: 'This is normal ageing; look after hearing and blood pressure', w: 'Slow retrieval with normal tests and normal daily life.'}, {q: 'A man who never went to school scores 20 of 30 on the MMSE. His family see no change. What next?', o: ['Use norms that suit his schooling; ask about daily life', 'Tell him that he has dementia', 'Order an amyloid PET scan before any other step', 'Start memantine'], a: 'Use norms that suit his schooling; ask about daily life', w: 'Low schooling lowers scores. Function and change over time decide.'}, {q: 'Which first symptom points most to a problem in the parietal lobes?', o: ['Getting lost and copying badly', 'Laughing at bad news', 'Losing the meaning of words', 'Shuffling steps'], a: 'Getting lost and copying badly', w: 'Space and vision are parietal and occipital. Social change is frontal, word meaning is temporal.'}],
  r: [['Lancet standing Commission: dementia prevention, intervention and care. 2024', 'https://doi.org/10.1016/S0140-6736(24)01296-0'], ['Bai et al. Worldwide prevalence of mild cognitive impairment. Age Ageing 2022', 'https://doi.org/10.1093/ageing/afac173'], ['Salemme et al. Prognosis of mild cognitive impairment. 2025', 'https://doi.org/10.1002/dad2.70074'], ['SPRINT MIND. JAMA 2019', 'https://doi.org/10.1001/jama.2018.21442'], ['Dementia in Saudi Arabia: systematic review. J Alzheimers Dis 2026', 'https://doi.org/10.1177/13872877261485493']]}]},

{n: 'Diagnose', d: 'Delirium first, then the dementias.', l: [
 {t: 'Delirium: find it, treat the cause', m: 12, g: ['Recognise the quiet form as well as the loud one', 'Use the 4AT', 'Search for the causes and prevent the next one'],
  s: [
   {h: 'An acute failure of attention', v: {f: 'dm-triphasic', cap: 'EEG of a woman of 42 confused by a chemotherapy drug: a burst of large triphasic waves in every row.'}, p: `**Delirium** is a disturbance of **attention and awareness** that begins over hours to days, goes up and down, and is caused by illness, a drug, withdrawal or a toxin.

It is an emergency sign, like chest pain. In older patients it goes with nearly twice the risk of death over about two years, and more often with a move to a care home and later dementia.

It is common and missed. In one Saudi hospital 32 of 147 patients aged 60 or over (22%) had delirium on admission. The doctor had written it down in only 7 of the 32.

- **Hyperactive**: restless, shouting, pulling at lines
- **Hypoactive**: quiet, slow, sleepy, not eating. This one is missed.
- **Mixed**: changes between the two`, q: {q: 'Which patient with delirium is most likely to be missed?', o: ['The one who lies still and eats nothing', 'The one who shouts at night', 'The one who pulls out a cannula', 'The one who sees insects on the wall'], a: 'The one who lies still and eats nothing', w: 'Hypoactive delirium looks like tiredness or depression.'}},
   {h: 'Find it in two minutes', v: {lab: 'dementia/eeg/ad', cap: 'Diffuse slow waves. This is a patient with Alzheimer disease; delirium also slows the EEG, so the EEG cannot separate the two.'}, p: `NICE advises the [[4AT::lab.html#dementia/bed]] on wards, and the CAM-ICU or ICDSC in intensive care and the recovery room. The 4AT checks alertness, four orientation questions, months backwards and a recent change. **4 or more means possible delirium.** Sensitivity and specificity are both about 88%.

The **CAM** needs a sudden or fluctuating change **and** poor attention, plus **either** disorganised thinking **or** altered alertness.

| | Delirium | Dementia |
| Start | Hours to days | Months to years |
| Attention | Poor | Often kept early |
| Alertness | Changed | Normal until late |
| Course | Goes up and down | Slow and steady |

[[Lewy body dementia::lab.html#dementia/cases/visitors]] also fluctuates and brings visions. If you cannot tell delirium from dementia, **manage it as delirium first**.`, tool: {n: 'Try it: score nine patients', d: 'Choose "Practise on patients" and give each one a 4AT score.', h: 'lab.html#dementia/bed'}},
   {h: 'Search for causes, in the plural', v: {f: 'dm-bladder', cap: 'Bedside ultrasound: 600 mL in the bladder of a man of 40 with violent delirium after surgery. He cleared after a catheter.'}, p: `A **vulnerable brain** (age 65 or over, dementia, hip fracture, severe illness) meets one or more **triggers**.

- **Drugs**: anticholinergics (amitriptyline, promethazine, oxybutynin), benzodiazepines, opioids; also withdrawal of alcohol or sedatives
- **Infection**: chest, urine, skin, brain
- **Metabolic**: glucose, sodium, calcium, kidney, liver, oxygen, carbon dioxide
- **Pain, constipation, [[urinary retention::lab.html#dementia/pics/bla]]**
- **Heart**: infarct, heart failure
- **Brain**: [[subdural haematoma::lab.html#dementia/pics/sdh]], [[stroke::scan:rmca]], seizure, meningitis

Bacteria in the urine of an old person without fever or urinary symptoms do not explain delirium. Keep looking.`, q: {q: 'A man of 80 is confused for one day. Urine culture grows bacteria. No fever, no urinary symptoms. He began oxybutynin three days ago. What do you do?', o: ['Stop oxybutynin and keep looking for causes', 'Give antibiotics and stop the search', 'Give diazepam at night', 'Diagnose Alzheimer disease'], a: 'Stop oxybutynin and keep looking for causes', w: 'The new anticholinergic is a likely trigger. Bacteria in the urine are common at this age.'}},
   {h: 'The first minutes', v: {f: 'dm-asterixis', cap: 'How to look for asterixis: arms out, wrists bent back, fingers spread. The hands drop and recover.'}, p: `1. **Airway, breathing, circulation. Oxygen saturation and glucose now.**
2. Temperature, pulse, blood pressure.
3. Examine: neck stiffness, one-sided weakness, [[asterixis::fig:dm-asterixis~A drawing of the test, from a published review.]] (liver, kidney, carbon dioxide or drugs), abdomen, bladder, skin, hidden fracture.
4. Read the **drug chart** from the last week.
5. Blood count, sodium, calcium, kidney and liver function, CRP, ECG, urine if there are symptoms, chest X-ray if the chest is suspect.
6. **CT head** if there are focal signs, a head injury, anticoagulants, a falling level of consciousness, or no cause found. **Lumbar puncture** if you suspect meningitis or encephalitis. **EEG** if you suspect [[seizures without convulsions::course.html#epi/11]].

! Poor diet, alcohol, vomiting or weight-loss surgery: give **thiamine IV** at once, before or with glucose. If glucose is low, do not delay it. For suspected [[Wernicke encephalopathy::lab.html#dementia/pics/wer]] a common high dose is 500 mg three times a day; check local guidance. Eye signs, ataxia and confusion appear together in only a minority.`},
   {h: 'Treat the person, prevent the next one', v: {f: 'dm-triphok', cap: 'The same woman eight days after the first symptoms. The drug was stopped, levetiracetam was given, and the EEG is normal.'}, p: `**Treat the causes.** No drug cures delirium itself.

**Calm the room**: a familiar person, clear short sentences, glasses and hearing aids, light by day and dark by night, a clock, no moves between wards. Avoid tying the patient down.

**Drugs only** if the person is very distressed or in danger and calming has failed. NICE suggests short-term **haloperidol**, lowest dose, usually for a week or less. It is **contraindicated in Parkinson disease and Lewy body dementia**, and when the QT interval is long. Do an ECG first. **Benzodiazepines** can cause or prolong delirium; keep them for withdrawal of alcohol or sedatives.

**Prevention works.** Care with several parts (orientation, fluids, food, walking, sleep, pain control, bowels, drug review) lowers new delirium by about **43%** in hospital patients.

Afterwards tell the family that it can take weeks to clear, and test memory again later. Delirium may be the first sign of a hidden dementia.`}],
  k: ['Sudden, fluctuating, poor attention: delirium until proved otherwise.', 'The quiet patient is the one you miss.', '4AT of 4 or more: assess now.', 'Look for several causes, and read the drug chart.', 'Thiamine early if diet or alcohol is a risk.'],
  x: [{q: 'A woman of 82 with Alzheimer disease was talkative on Monday. On Wednesday she sleeps by day and cannot say two months backwards. Her daughter says "the dementia got worse". Best answer', o: ['This is delirium until proved otherwise; look for a cause', 'This is expected; increase donepezil', 'This is depression; start sertraline', 'This is a new type of dementia; order an amyloid PET'], a: 'This is delirium until proved otherwise; look for a cause', w: 'Dementia does not change in two days. It makes delirium more likely.'}, {q: 'A man with Parkinson disease becomes delirious with pneumonia and frightens his neighbours. Which step is wrong?', o: ['Haloperidol 5 mg by injection', 'Treating the pneumonia', 'Asking his son to sit with him', 'Checking oxygen and glucose'], a: 'Haloperidol 5 mg by injection', w: 'It blocks dopamine and can leave him rigid and unable to swallow.'}, {q: 'Which measure has good evidence to prevent delirium after a hip fracture?', o: ['Walking, fluids, sleep, glasses and drug review', 'Diazepam every night for the first week in hospital', 'A urinary catheter for every patient', 'Routine haloperidol from the day of admission'], a: 'Walking, fluids, sleep, glasses and drug review', w: 'Several simple measures together. Catheters and sedatives increase the risk.'}],
  r: [['NICE CG103. Delirium: prevention, diagnosis and management (updated 2023)', 'https://www.nice.org.uk/guidance/cg103'], ['MHRA. Haloperidol in older people with delirium. 2021', 'https://www.gov.uk/drug-safety-update/haloperidol-haldol-reminder-of-risks-when-used-in-elderly-patients-for-the-acute-treatment-of-delirium'], ['4AT user guide', 'https://www.the4at.com/userguide'], ['Tieges et al. Accuracy of the 4AT. Age Ageing 2021', 'https://doi.org/10.1093/ageing/afaa224'], ['Cochrane review: preventing delirium without drugs. 2021', 'https://doi.org/10.1002/14651858.CD013307.pub3']]},

 {t: 'Alzheimer disease', m: 13, g: ['Explain plaques, tangles and how tau spreads', 'Recognise the typical story and the atypical ones', 'Use biomarkers in the right patient'],
  s: [
   {h: 'Two proteins', v: {f: 'dm-plaques', cap: 'A: amyloid plaques. B: tau tangles inside neurons. C, D: Lewy body and TDP-43, which often come with them.'}, p: `**Amyloid beta** collects **between** cells as plaques. **Tau** collects **inside** neurons as tangles. Amyloid comes first, many years before symptoms. Tau follows, starts in the medial temporal lobe and spreads through the cortex. Symptoms follow **tau and loss of neurons** more closely than amyloid.

**Who gets it?** Age is the strongest risk. The **APOE ε4** gene raises risk, more with two copies, but it is not a diagnostic test. Rare families carry a change in **APP, PSEN1 or PSEN2**, with onset often before 60.

Many old brains hold more than one disease. After the age of 80, TDP-43 disease of the limbic system (**LATE**) is found in more than 20% and can imitate Alzheimer disease.`, q: {q: 'Which change follows the patient\'s symptoms most closely?', o: ['Spread of tau', 'Amount of amyloid', 'Number of APOE ε4 copies', 'Size of the ventricles at birth'], a: 'Spread of tau', w: 'Many people have amyloid without symptoms. Symptoms appear as tau spreads.'}},
   {h: 'The typical story', v: {f: 'dm-mta4', cap: 'Very small hippocampi and wide fluid spaces, atrophy grade 4, in another study participant. Compare it with the first lecture.'}, p: `Slow and steady over years:

1. **Recent memory** fails: repeated questions, lost objects, missed appointments. Hints do not help.
2. **Words, places and planning**: pauses for names, lost on known roads, bills unpaid.
3. **Basic care**: dressing, washing, continence, recognising family. Agitation, wandering.
4. **Late**: few words, trouble swallowing, bed-bound.

Walking and the neurological examination are **normal early**. Early falls, visions, stiffness, seizures or one-sided signs should make you doubt the diagnosis.

MRI may show small hippocampi and [[parietal atrophy::fig:dm-admri~Man of 76 with severe memory loss: small hippocampi (A), parietal atrophy (B, C).]]. A normal MRI does not exclude the disease, and small hippocampi also occur in [[frontotemporal dementia::fig:dm-tpole~MAPT gene disease: hippocampi and temporal poles are severely shrunken.]].`, tool: {n: 'Try it: the same question five times', d: 'Take the history of a retired teacher and choose the first steps.', h: 'lab.html#dementia/cases/teacher'}},
   {h: 'When it does not start with memory', v: {f: 'dm-variants', cap: 'Five patients with atypical Alzheimer disease. Left: low sugar use in colour. Right: tau. Each row has its own place.'}, p: `| Variant | First problem | Place |
| [[Posterior cortical atrophy::lab.html#dementia/pics/pca]] | Cannot find objects in view, read a line or judge distance | [[Occipital::anat.html#body/brain/cx:L:Pericalcarine]] and parietal |
| Logopenic aphasia | Searches for words, cannot repeat a sentence | Left temporoparietal |
| Frontal (behavioural, dysexecutive) | Behaviour or planning | Frontal, temporal, parietal |

These often begin before 65. People with posterior cortical atrophy go from one optician to another with healthy eyes. Ask them to describe a busy picture and to [[draw a clock::fig:dm-clockpca~Clock in posterior cortical atrophy.]].`, q: {q: 'A teacher of 59 has had three new pairs of glasses in a year. Eyes are normal. She cannot find the cup on a full table. Think of', o: ['Posterior cortical atrophy', 'Cataract', 'Functional disorder', 'Lewy body dementia with visions'], a: 'Posterior cortical atrophy', w: 'She sees parts but not the whole. MRI and FDG-PET look at the back of the brain.'}},
   {h: 'Biomarkers', v: {f: 'dm-amyloid', cap: 'Amyloid PET with three tracers. Top row negative, bottom row positive: the signal reaches the edge of the cortex.'}, p: `Use them when the diagnosis is unsure or when an amyloid antibody is planned.

- **CSF**: low Aβ42/40, raised p-tau
- **[[Amyloid PET::lab.html#dementia/pics/amy]]**: plaques, yes or no
- **[[Tau PET::lab.html#dementia/pics/tau]]**: where tau has spread
- **Blood p-tau217**: promising and spreading fast. The 2025 Alzheimer's Association guideline allows a blood test in specialist care only. To replace PET or CSF it must have at least 90% sensitivity **and** specificity. Many tests on sale do not reach this.

A positive test shows **amyloid disease**. It does not prove that this explains the symptoms, because amyloid is common in old age.

**Do not** use APOE testing or an EEG to diagnose Alzheimer disease (NICE).`},
   {h: 'Two ways to define the disease', v: {f: 'dm-tau', cap: 'Tau PET. Top: no symptoms, no uptake. Middle: mild impairment. Bottom: dementia, wide uptake.'}, p: `In 2024 two expert groups disagreed.

| | Alzheimer's Association | International Working Group |
| The disease is | Biological | Clinical and biological |
| Healthy person, positive test | Has Alzheimer disease, stage 1 | Is at risk |

The first group stages biology by PET: **A** amyloid only, **B** tau in the medial temporal lobe, **C** moderate and **D** high tau in the cortex. Clinical stages run from 0 to 6; stage 3 is mild impairment and 4 to 6 are mild, moderate and severe dementia.

Both agree on the point that matters in clinic: **do not test people without symptoms** outside research.`, q: {q: 'A healthy woman of 55 whose mother had dementia asks for a blood p-tau217 test. Best reply', o: ['Not advised without symptoms; work on her risk factors', 'Yes, then start an antibody if it is positive', 'Yes, a negative test means she will never get it', 'No, because Alzheimer disease is never inherited'], a: 'Not advised without symptoms; work on her risk factors', w: 'Many people with a positive test do not develop symptoms soon. The test would bring worry without a treatment.'}},
   {h: 'What an EEG can and cannot say', v: {lab: 'dementia/eeg/adn', cap: 'Man of 70 with Alzheimer disease, MMSE 14. The rhythm at the back is still about 9 per second.'}, p: `Count the waves in one second in the rows that end in O1 and O2. In a healthy adult who is awake it is [[8 or more::lab.html#dementia/eeg/ctrl]].

In Alzheimer disease the rhythm often [[slows::lab.html#dementia/eeg/ad]], but this man has a normal speed and a lower MMSE than the woman with slow waves.

**One EEG cannot diagnose dementia or tell its type.** Ask for one when you suspect seizures, delirium without a clear cause, or Creutzfeldt-Jakob disease.`, tool: {n: 'Try it: count the rhythm in four people', d: 'Compare a healthy person with three patients, then take the test.', h: 'lab.html#dementia/eeg'}}],
  k: ['Amyloid first, tau next, symptoms last.', 'Early memory loss that hints do not help, slow and steady.', 'It can start with vision, words or behaviour.', 'Biomarkers are for people with symptoms and a real question.', 'A normal MRI or EEG does not exclude it.'],
  x: [{q: 'A man of 72 has three years of slow memory loss. MRI is reported as normal for age. The next thought should be', o: ['Alzheimer disease is still possible; consider CSF or FDG-PET', 'Alzheimer disease is excluded; look for depression only', 'Memory loss with a normal MRI is a functional disorder', 'A normal MRI means that he has Lewy body dementia'], a: 'Alzheimer disease is still possible; consider CSF or FDG-PET', w: 'NICE: do not rule out Alzheimer disease on CT or MRI alone.'}, {q: 'A woman of 85 has vascular dementia after four strokes. Her amyloid PET is positive. This means', o: ['Amyloid is present; it may or may not add to her symptoms', 'Her strokes were a wrong diagnosis from the start', 'She has only Alzheimer disease and needs an antibody', 'The scan is wrong, because the two do not coexist'], a: 'Amyloid is present; it may or may not add to her symptoms', w: 'Amyloid is common at this age, and mixed disease is common too.'}, {q: 'Which feature in the first year should make you doubt typical Alzheimer disease?', o: ['Repeated falls and stiff limbs', 'Repeated questions', 'Lost keys', 'Trouble with a new phone'], a: 'Repeated falls and stiff limbs', w: 'Early gait and motor signs suggest Lewy body, vascular or another disease.'}],
  r: [['Jack et al. Revised criteria for Alzheimer disease. 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11350039/'], ['Dubois et al. International Working Group. JAMA Neurol 2024', 'https://doi.org/10.1001/jamaneurol.2024.3770'], ['Blood biomarkers: clinical practice guideline. 2025', 'https://doi.org/10.1002/alz.70535'], ['Whitwell. Atypical variants of Alzheimer disease. 2024', 'https://doi.org/10.3389/fnins.2024.1352822']]},

 {t: 'Vascular, Lewy body and frontotemporal', m: 14, g: ['Link a vascular lesion to the way thinking fails', 'Apply the Lewy body criteria', 'Recognise frontotemporal dementia in a person who passes the memory test'],
  s: [
   {h: 'Vascular cognitive impairment', v: {f: 'dm-percheron', cap: 'Diffusion MRI (A): a small infarct in each medial thalamus. One artery supplies both (B).'}, p: `Thinking is typically **slow**, with poor **planning**. Hints help memory. Early changes in walking, bladder and mood are common.

| Pattern | Course |
| [[Small vessel disease::lab.html#dementia/pics/faz]] | Slow |
| Several large infarcts | In steps |
| One **strategic** infarct | Sudden, in one step |

Strategic places include the [[thalamus::anat.html#body/deep/dp:thalamus_L]], the left frontal and temporal lobes and the right parietal lobe.

White matter spots are very common with age. Do not blame them alone unless the amount and the story fit. NICE also says not to rule out vascular dementia on the amount of damage alone. **Mixed** disease with Alzheimer is common.

In a young person with migraine with aura, strokes and white matter disease in the [[temporal poles::lab.html#dementia/pics/cad]], think of **CADASIL**.`, q: {q: 'A woman of 60 wakes with sudden severe memory loss and sleepiness. She was well yesterday. Which scan helps most?', o: ['Diffusion MRI', 'Amyloid PET', 'Dopamine transporter scan', 'Hippocampal volume'], a: 'Diffusion MRI', w: 'Sudden means vascular first. A small infarct of both thalami is easily missed on CT.'}},
   {h: 'Cerebral amyloid angiopathy', v: {f: 'dm-caa', cap: 'Blood-sensitive MRI, man of 75: many small black dots, only in the lobes, most at the back.'}, p: `Amyloid in the walls of cortical vessels makes them **leak**. It is often found with Alzheimer disease.

Look for **lobar** microbleeds, [[surface blood and lobar haemorrhage::fig:dm-caacss~Blood along the surface (circles) and microbleeds. One year later: a large lobar haemorrhage.]]. Bleeds from high blood pressure prefer the [[deep nuclei, pons and cerebellum::course.html#stroke/8]].

**Probable** disease (Boston criteria 2.0, age 50 or over): two or more strictly lobar bleeds, or one plus a typical white matter sign.

Short, repeated spells of spreading numbness may be mistaken for transient ischaemic attacks. Take care with antithrombotic drugs, and with [[amyloid antibodies::lab.html#dementia/pics/ars]].`},
   {h: 'Dementia with Lewy bodies', v: {f: 'dm-dat', cap: 'Dopamine transporter scans. A is normal: two commas. B to E are abnormal; in D only two dots remain.'}, p: `**Four core features:**

1. **Fluctuation** of attention and alertness, like delirium that comes and goes
2. **Visual hallucinations**: well formed, often people, children or animals
3. **REM sleep behaviour disorder**: acts out dreams, often years earlier
4. **Parkinsonism**: one of slowness, rigidity or rest tremor

**Three tests that count**: low dopamine transporter uptake, low cardiac MIBG uptake, REM sleep without loss of muscle tone on a sleep study.

| Diagnosis | Dementia plus |
| Probable | Two core features, or one core feature and one test |
| Possible | One core feature, or one test without core features |

Supporting: preserved hippocampi, faints, constipation, loss of smell, the [[cingulate island::lab.html#dementia/pics/isl]].

**One-year rule**: dementia before or within a year of parkinsonism is Lewy body dementia. Dementia later in established Parkinson disease is Parkinson disease dementia.`, q: {q: 'A man with dementia sees children in his room and acts out dreams. There is no stiffness. His dopamine transporter scan is normal. He has', o: ['Probable Lewy body dementia', 'No Lewy body disease', 'Parkinson disease', 'Alzheimer disease for certain'], a: 'Probable Lewy body dementia', w: 'Two core features are enough. A normal scan does not exclude it.'}, tool: {n: 'Try it: children in the living room', d: 'Open the clues, count the core features and choose what to avoid.', h: 'lab.html#dementia/cases/visitors'}},
   {h: 'The drug that can harm', v: {f: 'dm-island', cap: 'Blood flow. Top: normal. Middle: Alzheimer. Bottom: Lewy body, where the posterior cingulate (arrow) stays bright.'}, p: `People with Lewy body dementia can have **severe reactions to antipsychotics**: sudden rigidity, sedation, confusion, even death. Avoid haloperidol.

! Before any sedative in a confused older person ask: "Does he see things that are not there? Does he act out his dreams? Is he stiff or slow?"

If visions do not frighten the patient, explain them and leave them. If they do:

1. Look for delirium and reduce drugs that cause visions.
2. Give a **cholinesterase inhibitor** (donepezil or rivastigmine). It helps attention and visions.
3. If danger remains, a specialist may try a very low dose of quetiapine, though the evidence is weak.

Levodopa may help stiffness. Start low, because it can worsen visions.`},
   {h: 'Behavioural frontotemporal dementia', v: {f: 'dm-ftdpet', cap: 'Woman of 63. Colour shows lost sugar use: the frontal lobes, right more than left. The parietal lobes are spared.'}, p: `Often begins before 65. **Personality changes first** and memory tests may be normal, so it is taken for depression, mania or a marriage problem.

**Possible** disease needs three of six:

- Disinhibition
- Apathy
- Loss of empathy
- Repeated or ritual behaviour
- Overeating, sweet foods
- Poor planning with memory and space kept

**Probable** adds loss of function and [[frontal or temporal change on a scan::lab.html#dementia/pics/ftdm]].

The protein is usually **tau** (for example in [[Pick disease::fig:dm-pick~Round tau bodies inside neurons (brown).]]) or **TDP-43**. Genes: C9orf72, GRN, MAPT. Look for wasting and twitching, because [[motor neuron disease::course.html#periph/7]] can come with it.`, q: {q: 'A bank clerk of 56 steals from colleagues, eats only sweets and does not care that his wife is ill. MMSE 29. Most useful next step', o: ['MRI and a history from his wife', 'Reassure him because the MMSE is normal', 'Lithium for one year', 'Amyloid antibody'], a: 'MRI and a history from his wife', w: 'New disinhibition, loss of empathy and a change in diet at 56. The memory score does not test this.'}},
   {h: 'When language goes first', v: {f: 'dm-svpet', cap: 'FDG-PET: both temporal poles are dark, the left more (arrows). Word meaning is lost.'}, p: `**Primary progressive aphasia**: language fails first and is the main problem in daily life at the start.

| Variant | Speech | Usual place |
| Semantic | Fluent, but asks "what is a camel?" | Temporal poles, left more |
| Nonfluent | Effortful, poor grammar | [[Left inferior frontal::anat.html#body/brain/cx:L:Pars Opercularis]] |
| Logopenic | Pauses for words, cannot repeat a sentence | Left temporoparietal |

The first two usually belong to the frontotemporal group. The logopenic form is usually Alzheimer disease.

A sudden aphasia is a **stroke** until proved otherwise.`}],
  k: ['Sudden or stepwise, slow thinking, poor planning: vascular.', 'Two of four: fluctuation, visions, dream enactment, parkinsonism.', 'No haloperidol in Lewy body dementia.', 'New behaviour after 50 with a normal memory test: scan the brain.', 'A normal dopamine scan does not exclude Lewy body dementia.'],
  x: [{q: 'A woman of 74 with dementia received haloperidol for agitation. Next day she is rigid, drowsy and cannot swallow. Which question would have prevented this?', o: ['Does she see people who are not there?', 'Does she have a family history of stroke?', 'Is she left-handed?', 'Did she go to school?'], a: 'Does she see people who are not there?', w: 'Visions, dream enactment, stiffness and fluctuation warn of Lewy body dementia.'}, {q: 'MRI in a man of 71 with memory loss shows 12 microbleeds, all in the lobes. This matters most for the decision about', o: ['Anticoagulants and amyloid antibodies', 'Donepezil and a hearing test', 'Memantine and vitamin D', 'Glasses and a walking stick'], a: 'Anticoagulants and amyloid antibodies', w: 'Probable cerebral amyloid angiopathy raises the risk of lobar haemorrhage.'}, {q: 'A patient speaks fluently but asks "What is a fork?" when shown one. Which part of the brain is shrinking?', o: ['Left temporal pole', 'Right parietal lobe', 'Both occipital lobes', 'Cerebellum'], a: 'Left temporal pole', w: 'Loss of word and object meaning is the semantic variant.'}],
  r: [['McKeith et al. Lewy body criteria, fourth report. Neurology 2017', 'https://doi.org/10.1212/WNL.0000000000004058'], ['Rascovsky et al. Behavioural frontotemporal dementia. Brain 2011', 'https://doi.org/10.1093/brain/awr179'], ['Charidimou et al. Boston criteria 2.0. Lancet Neurol 2022', 'https://doi.org/10.1016/S1474-4422(22)00208-3'], ['VasCog-2-WSO criteria. JAMA Neurol 2025', 'https://doi.org/10.1001/jamaneurol.2025.3242']]},

 {t: 'Reversible and rapid: do not miss these', m: 13, g: ['Order the basic work-up for every patient', 'Recognise hydrocephalus, subdural haematoma and autoimmune encephalitis', 'Work up a rapid dementia step by step'],
  s: [
   {h: 'Speed decides the urgency', v: {f: 'dm-csdh', cap: 'CT of a man of 58 with one month of poor memory: a dark right subdural collection with midline shift.'}, p: `| Time | Think of | Act |
| Hours, days | Delirium, stroke, encephalitis, seizures | Now |
| Weeks, months | [[Subdural::lab.html#dementia/pics/sdh]], autoimmune, tumour, infection, Creutzfeldt-Jakob | Admit or see this week |
| Years | Degenerative, vascular, hydrocephalus | Clinic |

**Chronic subdural haematoma**: headache, slow thinking, drowsiness, mild one-sided weakness or falls. The injury may be small or forgotten. Age, alcohol and anticoagulants raise the risk. This man had no known head injury. A year after surgery [[his scan was clear::fig:dm-csdhpost~The same man one year after surgery.]].`, q: {q: 'Which patient needs a scan today?', o: ['Two weeks of confusion, headache and a drifting arm', 'Three years of slow memory loss, normal examination', 'Forgets names, normal tests', 'Six years of known Alzheimer disease, no change'], a: 'Two weeks of confusion, headache and a drifting arm', w: 'Fast onset, headache and a focal sign.'}},
   {h: 'The basic work-up', v: {f: 'dm-mening', cap: 'A frontal meningioma (top) that had looked like a mood and thinking disorder. Bottom: after removal.'}, p: `For **every** patient with suspected dementia:

- History from a relative, drug review, mood, hearing and sight
- Neurological examination, walking, blood pressure
- Blood count, sodium, calcium, glucose, kidney and liver function, **TSH, B12**
- **One structural scan**, MRI if possible

Add by risk or story: **syphilis and HIV** serology, folate, autoantibodies, CSF, EEG.

**B12 deficiency** can harm thinking, the cord and the nerves, sometimes with normal haemoglobin. Look for loss of vibration sense and a history of metformin, a strict vegan diet, stomach surgery or nitrous oxide. Treat a real deficiency. In people without one, B12 tablets do not improve thinking.

Low B12 or a raised TSH is often found **beside** a degenerative disease. Truly reversible dementia is rare, so treat and keep following.`},
   {h: 'Normal pressure hydrocephalus', v: {f: 'dm-nph', cap: 'Wide ventricles (A). Tight grooves at the top with wide Sylvian fissures (B, red lines).'}, p: `**Walking, then thinking, then bladder.** Steps are short, wide and low, as if the feet stick to the floor. The arms swing well, unlike in Parkinson disease.

On the scan:

- Width of the frontal horns over the skull (Evans index) **above 0.3**
- **Tight** grooves at the top, **wide** Sylvian fissures
- [[Callosal angle::lab.html#dementia/pics/nphc]] under 90 degrees

Then remove 30 to 50 mL of CSF and compare walking before and after. A negative test does not exclude benefit.

**What a shunt does.** In the 2025 placebo-controlled trial of 99 people who walked better after drainage, walking speed rose by 0.21 m per second more with an open shunt. By three months, thinking and bladder were not clearly better. Subdural bleeding was more frequent: 12% against 2%.`, q: {q: 'A family asks what a shunt is most likely to improve. You say', o: ['Walking', 'Memory', 'Bladder control', 'Life expectancy'], a: 'Walking', w: 'That is what the placebo-controlled trial showed at three months.'}, tool: {n: 'Try it: feet stuck to the floor', d: 'Decide which scan sign counts and what to do before a shunt.', h: 'lab.html#dementia/cases/magnet'}},
   {h: 'Autoimmune encephalitis', v: {f: 'dm-lgi1', cap: 'FLAIR: the right medial temporal lobe is bright and swollen (arrows). LGI1 antibodies were positive.'}, p: `Memory loss, behaviour change or seizures over **days to weeks**, up to three months.

**LGI1** is the one to know in older people. Median onset is in the mid-60s, two thirds are men, and tumours are rare. Clues:

- **Faciobrachial dystonic seizures**: a one to two second jerk of face and arm on one side, many times a day
- **Low sodium** in 60 to 70%
- Bright medial temporal lobes on FLAIR, though MRI and CSF can be normal

Send antibodies in **blood and CSF**. Start immunotherapy early (steroids, immunoglobulin or plasma exchange) with a neurologist. Do not wait weeks for results. Give **aciclovir** if herpes encephalitis is possible.

**Do not over-call it.** Of 107 people wrongly given this diagnosis, 72% did not meet the criteria. A start slower than three months and a weak, nonspecific antibody in blood are warnings.`},
   {h: 'Creutzfeldt-Jakob disease', v: {f: 'dm-cjdribbon', cap: 'Diffusion MRI, woman of 66: the cortex is bright like a ribbon (arrows), across several artery areas.'}, p: `A misfolded **prion protein** spreads through the brain. Thinking fails in weeks to months, with **myoclonus**, ataxia, visual symptoms, and finally silence and immobility. It is fatal and has no treatment. Most cases (85% or more) are sporadic.

**Probable** sporadic disease (CDC):

1. A neuropsychiatric disorder **and a positive RT-QuIC** in CSF or another tissue, **or**
2. Rapid dementia, **two of four** (myoclonus; visual or cerebellar signs; pyramidal or extrapyramidal signs; akinetic mutism) **and one** positive test: [[EEG::lab.html#dementia/pics/cje]], 14-3-3 in CSF (illness under two years), or [[MRI::lab.html#dementia/pics/cjs]].

Other causes must be excluded. **RT-QuIC** is 99 to 100% specific. The periodic EEG often comes late. Under the microscope there are [[small holes::fig:dm-cjdhist~Cerebellar cortex: small vacuoles (short arrows) and loss of Purkinje cells.]].

Everyday contact is safe. Warn the laboratory and the operating theatre, because normal sterilisation does not destroy prions. Report it.`, d: `**Order of tests in a rapid dementia.** Day 1: glucose, sodium, calcium, ammonia, kidney and liver function, blood count, CRP, TSH, B12, HIV and syphilis serology, drug and alcohol history; thiamine if there is any risk. MRI with diffusion, FLAIR, blood-sensitive images and contrast. EEG. Then CSF: cells, protein, glucose, culture, herpes PCR, antibodies, RT-QuIC. If nothing explains it: CT of chest, abdomen and pelvis for cancer.

A published score (STAM3P) lists features that point to a **treatable** cause: seizures, tumour, age under 50, mania, MRI signs of encephalitis, movement disorder, cells in the CSF. Movement disorder also occurs in Creutzfeldt-Jakob disease, so one feature is not proof.`, q: {q: 'A man has six weeks of dementia and jerks. Which finding most suggests a treatable disease and not Creutzfeldt-Jakob disease?', o: ['Forty white cells in the CSF', 'Bright caudate on diffusion MRI', 'Startle myoclonus', 'Unsteady walking'], a: 'Forty white cells in the CSF', w: 'Cells mean inflammation or infection. Creutzfeldt-Jakob CSF usually has few or none.'}}],
  k: ['Weeks, not years: find the cause now.', 'Every patient: bloods with TSH and B12, and one scan.', 'Gait first, tight grooves on top: hydrocephalus.', 'Face and arm jerks with low sodium: LGI1.', 'Bright cortex plus RT-QuIC: Creutzfeldt-Jakob disease.'],
  x: [{q: 'A man of 67 has five weeks of memory loss, sodium 125 and brief jerks of the right face and hand. MRI is normal. What next?', o: ['LGI1 antibodies in blood and CSF, and early immunotherapy', 'Donepezil 5 mg and review of memory in six months', 'Repeat MRI in six months before any other test', 'Fluid restriction only, since sodium explains it all'], a: 'LGI1 antibodies in blood and CSF, and early immunotherapy', w: 'The seizures and the sodium make the diagnosis likely even with a normal MRI.'}, {q: 'A woman of 77 has dementia for three years. B12 is low. You give B12 and tell the family', o: ['Treat it, but the dementia may have another cause', 'She will be cured within a month of injections', 'B12 has no effect on the brain, so it can wait', 'The cause is found, so no brain scan is needed'], a: 'Treat it, but the dementia may have another cause', w: 'Low B12 is often found beside a degenerative disease.'}, {q: 'Ventricles are wide, and all grooves over the brain are equally wide. Walking is normal. This is most likely', o: ['General atrophy', 'Normal pressure hydrocephalus', 'Blocked aqueduct', 'Subdural haematoma'], a: 'General atrophy', w: 'In hydrocephalus the grooves at the top are tight and gait is the first problem.'}],
  r: [['Shunting for normal pressure hydrocephalus. N Engl J Med 2025', 'https://doi.org/10.1056/NEJMoa2503109'], ['CDC. Diagnostic criteria for Creutzfeldt-Jakob disease', 'https://www.cdc.gov/creutzfeldt-jakob/hcp/clinical-overview/diagnosis.html'], ['LGI1 encephalitis: a treatable dementia mimic. Br J Psychiatry 2024', 'https://doi.org/10.1192/bjp.2024.72'], ['Autoimmune encephalitis misdiagnosis. JAMA Neurol 2023', 'https://doi.org/10.1001/jamaneurol.2022.4251']]}]},

{n: 'Manage', d: 'Drugs, behaviour, antibodies, family.', l: [
 {t: 'Caring for a person with dementia', m: 14, g: ['Choose, start and stop the memory drugs safely', 'Manage agitation without reaching first for an antipsychotic', 'Explain amyloid antibodies and their danger honestly'],
  s: [
   {h: 'Memory drugs', v: {f: 'dm-avblock', cap: 'Complete heart block, about 40 a minute, in a woman of 72 taking galantamine for Alzheimer disease.'}, p: `They treat symptoms. The gain is small, and they do not stop the disease.

| Disease | NICE advice |
| Alzheimer, mild to moderate | Donepezil, rivastigmine or galantamine |
| Alzheimer, moderate | Consider adding memantine, or memantine alone if the others are not tolerated |
| Alzheimer, severe | Offer memantine, usually added |
| Lewy body | Donepezil or rivastigmine |
| Vascular | Only if Alzheimer or Lewy body disease is also likely |
| Frontotemporal | **Neither** |

**Donepezil**: 5 mg in the evening; after 4 to 6 weeks 10 mg if tolerated. **Memantine**: 5 mg a day, up by 5 mg each week to 10 mg twice a day; 5 mg twice a day in severe kidney disease.

! Before a cholinesterase inhibitor ask about **fainting, slow pulse, asthma or COPD, stomach ulcer and seizures**. Take the pulse and look at an ECG.

Common effects are nausea, diarrhoea, cramps and vivid dreams. A **rivastigmine patch** upsets the stomach less but can [[irritate the skin::lab.html#dementia/pics/pat]]. Do not stop these drugs only because the disease has become severe.`, q: {q: 'A man with Alzheimer disease has fainted twice since donepezil was started. Pulse 38. First step', o: ['Stop donepezil and do an ECG', 'Add memantine', 'Raise the dose to 10 mg', 'Order an EEG only'], a: 'Stop donepezil and do an ECG', w: 'The drug increases vagal effect and can cause heart block.'}},
   {h: 'Agitation, visions, night walking', v: {f: 'dm-bladder', cap: 'A full bladder caused this man\'s agitation. A person with dementia may not be able to say what hurts.'}, p: `Behaviour is a message. Before any drug:

1. **Is it new?** Then it is [[delirium::lab.html#dementia/bed]] until proved otherwise.
2. **Pain, bladder, bowels, hunger, cold, poor hearing.** In a trial in nursing homes, treating pain step by step reduced agitation.
3. **What happened just before?** Change the trigger: noise, hurry, a stranger at bath time.
4. Daylight, walking, music, familiar tasks, group **cognitive stimulation**.

**Antipsychotics** only for danger or severe distress: lowest dose, shortest time, review at least **every 6 weeks**, stop if there is no clear benefit. Tell the family why. In a study of 174,000 people with dementia, users had about twice the risk of pneumonia, and more strokes, clots, fractures and kidney injury.

NICE advises against **melatonin** for insomnia in Alzheimer disease, and against routine antidepressants for mild to moderate depression in mild to moderate dementia.`, q: {q: 'A woman in a care home hits the staff only when they wash her. She holds her right hip. Best first step', o: ['Examine the hip and treat pain', 'Risperidone', 'Lorazepam before washing', 'Move her to another home'], a: 'Examine the hip and treat pain', w: 'The behaviour has a trigger and a place. A fracture is possible.'}},
   {h: 'Amyloid antibodies: small gain', v: {f: 'dm-amyloid', cap: 'Amyloid PET, negative above and positive below. Amyloid must be proved before treatment.'}, p: `**Lecanemab** and **donanemab** clear amyloid. They are for **mild cognitive impairment or mild dementia** due to Alzheimer disease, with amyloid proved by PET or CSF. They do not bring memory back.

Over 18 months decline was slower by about 27% with lecanemab and 29% with donanemab. On an 18-point scale that is **0.45 and 0.7 points**. Experts disagree on whether a patient or family would notice this.

| Place | Status, checked December 2026 |
| Saudi Arabia | Lecanemab registered on 29 July 2025, only for people with **no or one** APOE ε4 copy. Donanemab is on the SFDA drug list (seen 31 December 2026); check its Saudi leaflet for who may have it |
| United States | Both approved, with a boxed warning. APOE test advised first |
| European Union | Both authorised in 2025, only for people with no or one APOE ε4 copy |
| England | NICE turned both down in June 2025. The makers' appeals succeeded on 20 March 2026. In late July 2026 NICE paused both reviews for price talks. No final decision yet |

This changes quickly. Check before you advise a family.`, tool: {n: 'Try it: weak on the left after an infusion', d: 'Decide what to do before anyone gives thrombolysis.', h: 'lab.html#dementia/cases/infusion'}},
   {h: 'ARIA: the danger', v: {f: 'dm-aria', cap: 'Two patients. A, C: swelling on FLAIR. B, D: surface blood (white arrows) and one microbleed (black arrow).'}, p: `**Amyloid-related imaging abnormalities**: vessels leak when amyloid is removed.

- **ARIA-E**: oedema or fluid in the grooves
- **ARIA-H**: microbleeds or surface blood

Most cases come in the first months and have **no symptoms**, so [[planned MRI scans::lab.html#dementia/pics/ari]] are part of the treatment. US labels ask for a scan before the first dose, then after 1, 2, 3 and 6 months of lecanemab, or before infusions 2, 3, 4 and 7 of donanemab. Some have headache, confusion, visual change or seizures. A few are [[severe::lab.html#dementia/pics/ars]] or fatal.

| APOE ε4 copies | Any ARIA, lecanemab | Any ARIA, donanemab |
| None | 13% | 25% |
| One | 19% | 36% |
| Two | 45% | 55% |

These come from separate trials, so do not compare the two columns directly. A slower dose increase has since lowered swelling with donanemab.

! **Stroke signs in a person on these drugs may be ARIA.** Get an MRI. Thrombolysis has caused fatal bleeding.

Many centres do not treat people who take anticoagulants or have [[many microbleeds::lab.html#dementia/pics/caa]].`, q: {q: 'A planned MRI shows new swelling in one occipital lobe. The patient on lecanemab feels well. What do you do?', o: ['Tell the specialist now; the drug is usually paused', 'Ignore it, because there are no symptoms at all today', 'Give thrombolysis', 'Double the next dose'], a: 'Tell the specialist now; the drug is usually paused', w: 'ARIA without symptoms still needs a decision and another MRI.'}},
   {h: 'Plan early: capacity, driving, family', v: {f: 'dm-pentpre', cap: 'Drawn by a woman with an MMSE of 28 who lost her way on known routes. A good score does not prove safe driving.'}, p: `**Say the diagnosis** clearly and kindly, in small pieces, with the family if the patient agrees.

**Capacity** belongs to **one decision at one time**. Can the person **understand** it, see how it **applies** to them, **reason** about it and **express** a choice? Treat delirium first, use hearing aids, choose their best hour. A diagnosis of dementia does not remove capacity.

**While they can still decide**: who will speak for them, money, wishes for care and feeding.

**Driving**: ask about accidents, scratches, getting lost, and whether the family would sit in the car. Clock drawing did not predict road tests. If in doubt advise stopping and arrange a road test where one exists. Rules on reporting differ, so ask what applies where you work.

**Safety**: cooker, medicines, falls, wandering, scams.

**Carers** are often a wife or daughter and often depressed. Ask "How are **you**?" Offer teaching, rest and one named contact.

**Late stage**: comfort. Offer food and drink by hand.`}],
  k: ['Pulse and ECG before a cholinesterase inhibitor.', 'No memory drugs in frontotemporal dementia.', 'New agitation is delirium or pain until proved otherwise.', 'Antibodies: early disease, proved amyloid, planned MRI scans, small gain.', 'Stroke signs on an antibody: think ARIA before thrombolysis.'],
  x: [{q: 'A woman of 70 with mild Alzheimer disease and two APOE ε4 copies lives in Riyadh and asks for lecanemab. By the 2025 SFDA registration', o: ['She is outside the approved group', 'She should start at a double dose', 'She can start without an MRI', 'She needs no amyloid test'], a: 'She is outside the approved group', w: 'The registration of July 2025 is for people with no or one copy, because two copies carry the highest risk of ARIA. Check for updates.'}, {q: 'A man with frontotemporal dementia is given donepezil by a relative who is a doctor. You advise', o: ['Stop it; it is not advised in this disease', 'Add memantine to make the effect stronger', 'Raise it to 10 mg after four weeks', 'Change it to galantamine or a patch'], a: 'Stop it; it is not advised in this disease', w: 'NICE advises against cholinesterase inhibitors and memantine in frontotemporal dementia.'}, {q: 'A woman with moderate dementia refuses a leg amputation. She can repeat the risks, says "I would die, and I prefer that to losing my leg", and says the same next day. She', o: ['May have capacity for this decision', 'Has no capacity, because she has dementia', 'Has no capacity, because she refuses', 'Needs an MMSE score to decide'], a: 'May have capacity for this decision', w: 'She understands, applies it to herself, gives reasons and is consistent. Capacity is judged for each decision, not by a score.'}],
  r: [['NICE NG97. Dementia: assessment, management and support', 'https://www.nice.org.uk/guidance/ng97'], ['Saudi Food and Drug Authority. Registration of Leqembi, 29 July 2025', 'https://www.sfda.gov.sa/en/news/18703'], ['SFDA drug list', 'https://www.sfda.gov.sa/en/drugs-list'], ['NICE. Lecanemab appraisal, project page', 'https://www.nice.org.uk/guidance/indevelopment/gid-ta11220'], ['Antipsychotic harms in dementia. BMJ 2024', 'https://doi.org/10.1136/bmj-2023-076268'], ['US label: lecanemab', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9d1ff786-e577-410a-a273-c4d7d0e4e975']]}]}
]};
