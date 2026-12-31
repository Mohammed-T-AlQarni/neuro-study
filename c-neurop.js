/* Course: neuropathies in depth. Goes on from the peripheral nerve course (c-periph.js), which covers levels, conduction basics and Guillain-Barré syndrome. */
(window.COURSES = window.COURSES || {}).neurop = {n: 'Neuropathies in depth', short: 'Neuropathy', lead: 'Five lectures: one method for any neuropathy, then diabetes and vitamins, the immune kinds, the inherited kinds, and how to treat pain, feet and causes.',
note: 'Follows the EAN/PNS guideline on CIDP (2021), the ADA Standards of Care (2026; a 2027 edition has since come out), the NeuPSIG review of neuropathic pain (2025) and NICE on vitamin B12 (2024). Drugs, licences and doses differ by country: check local guidance.',
units: [
{n: 'Understand', d: 'One method for every neuropathy.', l: [
 {t: 'A method for any neuropathy', m: 12, g: ['Describe any neuropathy with five questions', 'Tell axon from myelin on a real trace', 'Choose the first tests, and know when to hurry'],
  s: [
   {h: 'Five questions', v: {f: 'np-nerve-normal', cap: 'A normal sural nerve cut across. Each dark ring is the myelin round one axon. Disease can hit the axon, the myelin or the vessels.'}, p: `"Neuropathy" is not a diagnosis. Answer five questions and the list becomes short.

| Question | Why it helps |
| 1. How **fast**? | Days: emergency. Decades: inherited |
| 2. **Where**? | Even and feet first, or patchy |
| 3. Which **fibres**? | Motor, large sensory, small, autonomic |
| 4. **Axon or myelin**? | Damaged myelin is often treatable |
| 5. What **clue** does the patient carry? | Diabetes, drugs, family, weight loss |

Levels, dermatomes and Guillain-Barré syndrome are in the [[peripheral nerve course::periph.html#where]]. This course starts where that one stops.`},
   {h: 'Time and place', v: {f: 'np-mmn-hand', cap: 'Uneven wasting: the hand on the left of the picture is thin between the bones, the other is not. Ordinary diabetic neuropathy looks the same on both sides.'}, p: `**Time to the worst point**

- Within **4 weeks**: Guillain-Barré syndrome, vasculitis.
- Over **8 weeks**, or relapsing: CIDP.
- Years, noticed late: inherited.

**Place**

- **Length-dependent**: toes, then shins, then fingertips, the same on both sides. The longest axons fail first. Causes are mostly metabolic or toxic.
- **Patchy**: one nerve, then another. Think of [[vasculitis::lab.html#neurop/pics/vasc]], [[leprosy::fig:np-leprosy-us~Leprosy: a thick ulnar nerve just above the elbow (arrow).]] or multifocal motor neuropathy.
- **Weak near the trunk and far from it**: Guillain-Barré syndrome or CIDP.

! Ask: "Which toe or finger was first? Did the other side follow at the same time?" Two minutes on the story save weeks of tests.`, q: {q: 'A dropped foot three weeks ago, a numb ulnar area today, both painful. The pattern is', o: ['Patchy', 'Length-dependent', 'Weak near the trunk', 'Small fibre'], a: 'Patchy', w: 'Single nerves, one after another. With pain and speed this is vasculitis until excluded.'}},
   {h: 'Which fibres', v: {f: 'np-exam', cap: 'A ankle jerk, B 128 Hz fork, C temperature, D 10 g monofilament, E pin.'}, p: `| Fibres | Complaint | Test |
| Large sensory | Numb, unsteady in the dark | 128 Hz fork, joint position, ankle jerk |
| Small | Burning, cannot feel heat | Pin, temperature |
| Motor | Weak, wasted, cramps | Power, heel walking |
| Autonomic | Faints, bowel, erection, dry skin | Lying and standing blood pressure |

In a pure small fibre neuropathy power, reflexes and conduction studies are **normal**. That does not make the pain imaginary.`, tool: {n: 'Try it: the pattern finder', d: 'Tick time, place and fibres, and see how the list of causes changes.', h: 'lab.html#neurop/find'}},
   {h: 'Axon or myelin', v: {f: 'np-ncs-block', cap: 'Conduction block in a radial nerve. Top: shock far down the arm. Bottom: shock higher up, and the response almost vanishes.'}, p: `- **Axon dying**: responses are **small** from every point. Speed stays near normal. Under the microscope the [[myelin breaks into balls::lab.html#neurop/pics/teased]].
- **Myelin lost, axon alive**: signals are **slow**, or stop ([[block::fig:np-ncs-block~Conduction block in a radial nerve. The lower trace, from the higher shock, almost vanishes.]]), or arrive [[spread out::fig:np-ncs-disp~Temporal dispersion in a median nerve: the lower response is late, low and wide.]] (dispersion).

**Definite block**: the area of the response falls by **50% or more** between two points, without much spreading.

Uneven slowing usually means acquired disease. The same slowing in every nerve usually means inherited disease.`, q: {q: 'Every motor nerve conducts at 20 to 22 m/s, without block. The most likely group is', o: ['Inherited', 'CIDP', 'Diabetic', 'Vasculitic'], a: 'Inherited', w: 'Very slow and the same everywhere: CMT1. CIDP is uneven.'}},
   {h: 'What the needle adds', v: {lab: 'neurop/emg/nerve', cap: 'Real EMG after L5 root damage: one very large unit fires again and again on a flat line. Note the scale.'}, p: `When axons die, the survivors adopt the orphan muscle fibres. So units become **large and few**. In muscle disease units lose fibres, so [[many jagged units crowd in::lab.html#neurop/emg/muscle]] even for a gentle push.

Size, shape, number: say all three before you name a disease, and read the scale first.`, tool: {n: 'Try it: three real EMGs', d: 'Compare healthy muscle, nerve damage and muscle disease, then test yourself.', h: 'lab.html#neurop/emg/healthy'}},
   {h: 'Tests, in order', v: {f: 'np-us-normal', cap: 'Ultrasound of a normal median nerve (between arrowheads): small dark bundles in a bright net, area 5 mm².'}, p: `1. **Everyone**: glucose or HbA1c, **B12**, **serum immunofixation** (monoclonal protein), kidney, thyroid, blood count. The first three find the most.
2. **Glucose tolerance test** if the feet burn and the rest is normal.
3. **Nerve conduction** if it is fast, uneven, mostly motor, severe, or unexplained.
4. **By clue**: ANCA and hepatitis tests, HIV, genes, lumbar puncture, nerve ultrasound.
5. **Nerve biopsy**: last, mainly for vasculitis or amyloid.

! Hurry if it is getting worse in days or weeks, patchy, mostly weakness, or comes with weight loss or fainting on standing.`}],
  k: ['Time, place, fibres, axon or myelin, clue.', 'Even and feet first: metabolic or toxic. Patchy and painful: vasculitis.', 'Small responses: axon. Slow, blocked or spread: myelin.', 'Everyone gets glucose, B12 and immunofixation.'],
  x: [{q: 'A woman of 45 has burning soles. Power, ankle jerks and conduction studies are normal. The best next step is', o: ['Glucose tolerance test, then skin biopsy', 'Tell her that the nerves are healthy', 'Lumbar puncture for protein', 'Sural nerve biopsy this week'], a: 'Glucose tolerance test, then skin biopsy', w: 'Conduction studies see only large fibres. This can be small fibre neuropathy.'}, {q: 'A man of 60 has weak shoulders and hips, tingling hands and no reflexes. He has been getting worse for 11 weeks. The group is', o: ['CIDP', 'Guillain-Barré syndrome', 'Diabetic polyneuropathy', 'CMT'], a: 'CIDP', w: 'Weak near the trunk, reflexes gone, over 8 weeks.'}, {q: 'Conduction study: all responses are small, speeds are near normal, no block. Most likely', o: ['Axons have been lost', 'Myelin has been lost', 'The junction fails', 'The test was too early'], a: 'Axons have been lost', w: 'Fewer axons give a smaller response. Those left conduct at normal speed.'}],
  r: [['England et al. Laboratory and genetic testing in distal symmetric polyneuropathy (AAN). Neurology 2009', 'https://doi.org/10.1212/01.wnl.0000336370.51010.a1'], ['Van den Bergh et al. EAN/PNS guideline on CIDP. J Peripher Nerv Syst 2021', 'https://doi.org/10.1111/jns.12455'], ['Weis et al. Processing of nerve biopsies (open access). Clin Neuropathol 2012', 'https://doi.org/10.5414/NP300468']]}]},

{n: 'Diagnose', d: 'Metabolic, immune and inherited.', l: [
 {t: 'Diabetes, B12 and small fibres', m: 13, g: ['Screen a diabetic patient for neuropathy in five minutes', 'Recognise the kinds that are not ordinary', 'Find and treat B12 deficiency in time'],
  s: [
   {h: 'The usual diabetic neuropathy', v: {f: 'np-diab-nerve', cap: 'Diabetic nerve: few myelinated fibres, small clusters of regrowth (black arrows) and vessels with thick walls (white arrows).'}, p: `Even on both sides, feet first, mostly **sensory**, slow. Many patients feel nothing wrong, and that is the danger. In pooled Saudi studies about **39%** of people with diabetes had it.

**When to screen**: type 2 at diagnosis; type 1 after 5 years; then every year.

**How**

1. Pin **or** temperature (small fibres).
2. 128 Hz fork on the big toe (large fibres).
3. [[10 g monofilament::fig:np-monofil~Press until the nylon bends, eyes closed. Not felt means that protective sensation is lost.]] (protective sensation), never as the only test.
4. Look at the skin, the shape and the pulses.

Good glucose control prevents much of it in type 1. In type 2 it slows it less, so weight, blood pressure and lipids matter too.`},
   {h: 'Not every numb foot is diabetic', v: {f: 'np-cidp-us', cap: 'Nerve ultrasound. Top row: three patients with CIDP, one with a huge nerve (A, 54 mm²). A person with diabetes can get CIDP too.'}, p: `Look for another cause when you see:

- **Weakness** early or near the trunk
- **Uneven** or fast loss
- Hands before feet
- Short or mild diabetes with a severe neuropathy
- A monoclonal protein, weight loss or a family history

**Lumbosacral radiculoplexus neuropathy** (diabetic amyotrophy): severe pain in one thigh, then weakness and wasting, often with weight loss, sometimes later on the other side. Exclude a mass with MRI first.`, q: {q: 'A man with diabetes for two years has weak hips and shoulders and no reflexes, worse over three months. You', o: ['Ask for nerve conduction and immunofixation', 'Raise the metformin dose and review', 'Start pregabalin and review in a year', 'Explain that this is expected'], a: 'Ask for nerve conduction and immunofixation', w: 'This is not the pattern of diabetes. CIDP is treatable.'}},
   {h: 'Glucose that falls too fast', v: {f: 'np-ccm', cap: 'Small nerve fibres in the cornea: healthy (A) and diabetic neuropathy (B). Small fibres carry pain and run the autonomic system.'}, p: `**Treatment-induced neuropathy**: severe pain, or fainting and other autonomic trouble, within **8 weeks** of a large fall in HbA1c (2 points or more in 3 months). In one specialist clinic about 1 in 10 patients had it; when the fall was over 4 points the risk passed 80%.

Do not stop insulin. Hold glucose steady, treat pain and blood pressure, and check the **retina**.

**Autonomic neuropathy**: fast resting pulse, fall in standing pressure, full stomach, diarrhoea at night, erection failure, loss of the warning signs of a low glucose.`},
   {h: 'Small fibre neuropathy', v: {f: 'np-ienf', cap: 'Skin biopsy. Bottom: normal, thin fibres climb into the skin (arrows). Top: small fibre neuropathy, none are left.'}, p: `Burning feet, painful sheets, cannot judge the bath water. Vibration, reflexes and conduction are normal.

**Causes**: look for diabetes and prediabetes first; then Sjögren disease, sarcoidosis, B12, alcohol, HIV, some chemotherapy, amyloid, Fabry disease and sodium channel gene variants. About half stay unexplained.

**Proof**: a 3 mm **skin biopsy** above the ankle. It is specific (95 to 97%), but it misses many cases (sensitivity 45 to 80%), so a normal count does not exclude it. Normal values fall with age.`, q: {q: 'Why are conduction studies normal in small fibre neuropathy?', o: ['They record only large, fast fibres', 'The needle misses the nerve', 'The disease sits in the brain', 'The feet are too cold to test'], a: 'They record only large, fast fibres', w: 'Pain and temperature fibres are thin and slow, and their signal is too small to record.'}},
   {h: 'B12, and gas that destroys it', v: {f: 'np-glossitis', cap: 'Smooth red tongue in B12 deficiency. This woman of 86 also had tingling hands and feet and trouble walking.'}, p: `B12 deficiency can hit the nerves **and** the cord together: numb feet, lost vibration, absent ankle jerks with **upgoing** plantars. Anaemia may be missing.

| Total B12 | Meaning (NICE) |
| Under 180 ng/L | Deficient |
| 180 to 350 ng/L | Unclear: measure methylmalonic acid |
| Over 350 ng/L | Deficiency unlikely |

**Who**: metformin, vegan diet, autoimmune gastritis, stomach or bowel surgery.

**Nitrous oxide** ("laughing gas" from canisters) switches B12 off, so the level can look normal. Measure methylmalonic acid or homocysteine.

! Nerve or cord signs with a low, unclear or doubtful B12: take the blood, then **treat the same day**. UK practice: hydroxocobalamin 1 mg by injection on alternate days until no further improvement, then every 2 months. Products differ, so check your hospital.`, tool: {n: 'Try it: a case', d: 'Burning feet, metformin and an unclear B12.', h: 'lab.html#neurop/cases/c1'}},
   {h: 'Alcohol and kidney', v: {f: 'np-teased', cap: 'Single fibres. Top (C): myelin in balls because the axon is dying, the usual result of poisons and metabolic disease. Bottom (D): only myelin is lost.'}, p: `**Alcohol**: painful, sensory, length-dependent. It can happen in people who eat well; lack of **thiamine** adds a second, faster injury. Stop alcohol, give thiamine, improve the diet.

**Kidney failure**: length-dependent and axonal, with cramps and restless legs. It improves with enough dialysis or a transplant. Remember that gabapentin and pregabalin leave the body through the kidney: use lower doses.`}],
  k: ['Screen type 2 at diagnosis, type 1 after 5 years, then yearly.', 'Weak, uneven or fast is not ordinary diabetic neuropathy.', 'Do not let HbA1c fall too fast.', 'Nerve signs with possible B12 lack: treat before the result.'],
  x: [{q: 'A 20-year-old has numb legs and unsteady walking for two weeks. He inhales nitrous oxide at weekends. Total B12 is 380 ng/L. You', o: ['Send methylmalonic acid and start B12 today', 'Exclude B12 because the level is normal', 'Wait for the MRI before any treatment', 'Give folic acid alone'], a: 'Send methylmalonic acid and start B12 today', w: 'The gas switches off B12 without lowering the level. Image the cord too, but do not wait for it.'}, {q: 'HbA1c fell from 14 to 8% in ten weeks. Now the whole skin of the legs burns and he faints on standing. This is', o: ['Treatment-induced neuropathy', 'Guillain-Barré syndrome', 'Vasculitis', 'A panic disorder'], a: 'Treatment-induced neuropathy', w: 'Pain with autonomic failure soon after a large fall. Check the retina.'}, {q: 'A skin biopsy above the ankle is normal in a patient with typical burning feet. This means', o: ['Small fibre neuropathy is still possible', 'Small fibre neuropathy is excluded', 'The pain is psychological', 'A nerve biopsy is needed now'], a: 'Small fibre neuropathy is still possible', w: 'The test misses a good part of cases. Go on looking for the cause and treat the pain.'}],
  r: [['American Diabetes Association. Retinopathy, neuropathy and foot care: Standards of Care 2026', 'https://doi.org/10.2337/dc26-S012'], ['Gibbons and Freeman. Treatment-induced neuropathy of diabetes. Brain 2015', 'https://doi.org/10.1093/brain/awu307'], ['NICE NG239. Vitamin B12 deficiency in over 16s. 2024', 'https://www.nice.org.uk/guidance/NG239/chapter/Recommendations'], ['Diabetic neuropathy in Saudi Arabia: systematic review (open access). BMC Endocr Disord 2022', 'https://doi.org/10.1186/s12902-022-01167-4']]},
 {t: 'Immune neuropathies', m: 14, g: ['Recognise CIDP and its look-alikes', 'Tell multifocal motor neuropathy from ALS', 'Act fast in vasculitis'],
  s: [
   {h: 'CIDP: recognise it', v: {f: 'np-cidp-mrn', cap: 'MRI made to show nerves in CIDP: the brachial plexus is thick and bright, more on the right side of the picture (the patient\'s left).'}, p: `**Chronic inflammatory demyelinating polyradiculoneuropathy.** The immune system strips myelin from roots and nerves.

**Typical**: weak near the trunk **and** in hands and feet, both sides, with numbness and **reflexes weak or gone in all limbs**, worsening or relapsing for **at least 8 weeks**.

**Variants**: distal, multifocal (one nerve after another), focal, pure motor, pure sensory.

It can begin fast and look like [[Guillain-Barré syndrome::fig:gbs10~The ten steps of the Guillain-Barré guideline.]]. If the patient is still getting worse after 8 weeks, or relapses three times or more, call it CIDP and change the plan.`, q: {q: 'A patient treated for Guillain-Barré syndrome worsens for the third time, ten weeks after the start. Think of', o: ['CIDP with a fast start', 'A failed lumbar puncture', 'Motor neuron disease', 'A functional disorder'], a: 'CIDP with a fast start', w: 'Guillain-Barré syndrome has one course and peaks by 4 weeks.'}},
   {h: 'CIDP: prove it, and doubt it', v: {f: 'np-ncs-disp', cap: 'Median nerve. The lower response, from the higher shock, is late, low and spread out: myelin is lost unevenly. (This patient had multifocal motor neuropathy; CIDP can look the same.)'}, p: `**Nerve conduction** decides. In **two nerves** you need, for example, speed 30% or more below normal, a very late distal response, or block.

**Support**: high CSF protein with normal cells; thick nerves on [[ultrasound::lab.html#neurop/pics/cidpus]] or MRI; a clear answer to treatment.

**Look-alikes to exclude**

| Clue | Think of |
| IgM protein, numb feet, tremor | Anti-MAG neuropathy |
| Lambda protein, [[dark hairy skin::fig:np-poems-skin~POEMS: new thick hair on the shin and a darkened foot.]], oedema | POEMS |
| Fainting, weight loss, thick heart | Amyloid |
| Tremor, ataxia, IVIg fails | **Nodopathy** |
| Same slowing everywhere | CMT1 |

**Nodopathy**: antibodies to neurofascin-155, contactin-1 or Caspr1 at the node of Ranvier. It is now a separate disease. [[The roots can look the same::fig:np-nodo-plexus~Thick bright neck and lumbar roots in a man with neurofascin-155 antibodies.]]. IVIg helps little, and rituximab is often used.`},
   {h: 'CIDP: treat it', v: {f: 'np-cidp-mac', cap: 'Macrophages (brown) crowd inside a nerve in CIDP. They strip the myelin.'}, p: `- **First**: IVIg **or** steroids. Pure motor CIDP: IVIg.
- **If both fail**: plasma exchange, and question the diagnosis.
- **IVIg**: 2 g/kg in total over 2 to 5 days, then for example 1 g/kg every 3 weeks. Try to reduce every 6 to 12 months; some patients no longer need it.
- **Prednisolone** about 60 mg a day, lowered over 6 to 8 months, or pulses of dexamethasone once a month.
- **Later**: immunoglobulin under the skin. **Efgartigimod** under the skin lowers IgG; in the ADHERE trial, among people who had first improved on it, it cut the risk of relapse by about 60% against placebo. It has not been compared with IVIg.

Measure grip and walking before and after. Without numbers nobody knows whether it works.`},
   {h: 'Multifocal motor neuropathy', v: {f: 'np-ncs-block', cap: 'From a patient with multifocal motor neuropathy: the radial nerve is blocked between the two shocks.'}, p: `Slow, uneven weakness, often a **wrist or finger drop**, in a person of about 40, more often a man. Cramps and twitching are common. **Sensation is normal.** The muscle is weaker than it is thin, because the axons are blocked, not dead.

| | Multifocal motor | ALS |
| Follows | Single nerves | Spinal segments |
| Reflexes | Low where weak | Often brisk |
| Conduction block | Usual, can be hidden | No |
| Speech, breathing | Rare | Common later |

GM1 antibodies are present in about half. Treat with **IVIg**, repeated for years.

! **Steroids and plasma exchange can make it worse.** Block may be hard to find: ask the laboratory to test high up the arm.`, tool: {n: 'Try it: the barber\'s hand', d: 'Decide between ALS and a disease you can treat.', h: 'lab.html#neurop/cases/c5'}},
   {h: 'A monoclonal protein', v: {f: 'np-poems-skin', cap: 'POEMS: thick new hair on the shin, and a foot that has turned dark.'}, p: `A small band of one antibody is common in older people and is often innocent. With a neuropathy, take it seriously.

- **IgM: anti-MAG.** Over 60, numb feet, unsteady, tremor, little weakness. Very late distal responses. Slow. Rituximab helps some; many need no drug.
- **IgG or IgA, lambda: POEMS.** Polyneuropathy, Organs large, Endocrine, Monoclonal protein, Skin. Looks like CIDP but painful and resistant. Measure **VEGF**, image the bones, treat the plasma cells.
- **Any type: AL amyloid.** Pain, autonomic failure, [[large tongue::fig:np-tongue~AL amyloidosis: a swollen tongue.]], kidney and heart. Haematologist at once.`, q: {q: 'A man treated as CIDP does not respond. He has leg oedema, dark skin and a lambda band. Which test?', o: ['VEGF', 'GM1 antibodies', 'Uric acid', 'Copper'], a: 'VEGF', w: 'POEMS. The bones may show dense lesions.'}},
   {h: 'Vasculitic neuropathy', v: {f: 'np-vasc-art', cap: 'A small artery beside a nerve: its wall is full of inflammatory cells and is dying (arrows).'}, p: `Small arteries of the nerve close, and the axons beyond them die. **Sudden, painful, one nerve after another**: a foot drops, then a hand. With time the patches merge and look even, so ask how it **began**.

**Part of a wider disease**: weight loss, fever, purpura, asthma, sinus disease, blood in the urine, ANCA, hepatitis B or C, rheumatoid arthritis. **Nerves only** also occurs.

**Biopsy** a nerve that is affected, together with muscle.

**Treat**: high-dose steroids. If severe or part of a wider disease, add cyclophosphamide or rituximab. Dead axons do not wait: each day can cost a nerve.`, d: `The Peripheral Nerve Society advises steroids for at least 6 months when only nerves are affected, a second drug if it is severe or gets worse on steroids, and 18 to 24 months of azathioprine or methotrexate after remission.

Definite vasculitis needs two things under the microscope: inflammation of the vessel wall **and** damage to it. Cells round a vessel are not enough.`}],
  k: ['CIDP: over 8 weeks, weak near and far, reflexes weak or gone, uneven slowing.', 'CIDP that fails treatment: nodopathy, POEMS, amyloid or CMT.', 'Multifocal motor neuropathy: IVIg yes, steroids no.', 'Painful and patchy: vasculitis, this week.'],
  x: [{q: 'A man of 41 has a finger drop, then weakness of the other hand over two years. No numbness. Conduction shows block. What must you avoid?', o: ['Prednisolone', 'IVIg', 'Hand therapy', 'A second conduction study'], a: 'Prednisolone', w: 'Multifocal motor neuropathy. Steroids do not help and can harm.'}, {q: 'A woman of 28 with "CIDP" has a strong tremor and ataxia. Two courses of IVIg did nothing. Next', o: ['Neurofascin and contactin antibodies', 'A third course of the same IVIg', 'Riluzole and a second opinion', 'PMP22 deletion test'], a: 'Neurofascin and contactin antibodies', w: 'The picture of a nodopathy. The answer changes the drug.'}, {q: 'Which finding fits CMT1 better than CIDP?', o: ['The same slowing in every nerve', 'Block in two forearm nerves', 'Worsening over three months', 'High CSF protein'], a: 'The same slowing in every nerve', w: 'CSF protein can be raised in both. Uneven slowing and block mean acquired disease.'}],
  r: [['Van den Bergh et al. EAN/PNS guideline on CIDP. J Peripher Nerv Syst 2021', 'https://doi.org/10.1111/jns.12455'], ['Dubuisson et al. Revisiting multifocal motor neuropathy (open access). Brain 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13846721/'], ['Allen et al. Efgartigimod in CIDP (ADHERE). Lancet Neurol 2024', 'https://doi.org/10.1016/S1474-4422(24)00309-0'], ['Collins et al. PNS guideline on vasculitic neuropathy. J Peripher Nerv Syst 2010', 'https://doi.org/10.1111/j.1529-8027.2010.00281.x']]},
 {t: 'Inherited neuropathies and amyloid', m: 13, g: ['Suspect CMT from the feet and the family', 'Recognise TTR amyloid before the heart fails', 'Know what Fabry disease looks like in a child'],
  s: [
   {h: 'Charcot-Marie-Tooth disease', v: {f: 'np-cmt-foot', cap: 'CMT1A in a man of 52: high arches, heels turned in, curled toes.'}, p: `The commonest inherited neuropathy, about **1 in 2,500** people. Slow weakness and wasting of feet and calves, later hands. Trips, twisted ankles, never good at running.

**Clues that it is inherited**

- [[High arches and hammer toes::fig:np-cmt-side~High arch and hammer toes. CMT1A, found only after vincristine.]]
- Much loss on examination, **few complaints of tingling**
- Relatives with "the same feet"

! Ask to see the feet of the parents and siblings. Many have never been diagnosed. With marriage between cousins, think of recessive forms too: both parents can be healthy.`},
   {h: 'Two main types', v: {f: 'np-onion', cap: 'CMT1A nerve: rings of Schwann cells round most axons (onion bulbs), from myelin lost and rebuilt many times.'}, p: `| | CMT1 | CMT2 |
| Damaged | Myelin | Axon |
| Speed in the arm | Under 38 m/s, the same everywhere | Near normal, small responses |
| Nerves | Often thick | Not thick |
| First gene | **PMP22 duplication** (CMT1A) | MFN2 |

GJB1 on the X chromosome is also frequent: men are worse, women milder. Speed lies between the two types and can differ from nerve to nerve.

No drug yet stops CMT. Splints, exercise, hand therapy and foot surgery keep people walking.

**Vincristine can paralyse** a person with CMT1A. Look at the feet before chemotherapy.`, q: {q: 'Which test first in a family with thick nerves and 22 m/s in every nerve?', o: ['PMP22 duplication', 'TTR sequencing', 'Nerve biopsy', 'GM1 antibodies'], a: 'PMP22 duplication', w: 'Even slowing over generations: CMT1A is by far the likeliest.'}},
   {h: 'HNPP: nerves that dislike pressure', v: {f: 'np-tomac', cap: 'HNPP: one fibre with a thick sausage of folded myelin, a tomaculum (arrow).'}, p: `**Hereditary neuropathy with liability to pressure palsies.** One copy of the same gene, PMP22, is **missing**. (An extra copy gives CMT1A.)

**Painless** palsies after small pressure: a foot drop after crossing the legs, a numb hand after leaning on the elbow. They recover in days to months, and come back in other nerves. Conduction is slow at [[several pressure sites::fig:np-hnpp-us~HNPP: the median nerve is swollen at the wrist (32 mm²; upper limit 12).]] at once, even where there are no symptoms.

**Advice**: do not kneel, cross the legs or lean on the elbows for long; pad the arms and legs during operations.`},
   {h: 'TTR amyloid: recognise it', v: {f: 'np-amyl-nerve', cap: 'Hereditary TTR amyloid in a sural nerve. Congo red (b) colours the deposits red.'}, p: `The liver makes **transthyretin** (TTR). A changed form falls apart and settles as amyloid in nerves, heart, gut, kidney and eye. Dominant inheritance, but often no known family history.

**Red flags in any worsening neuropathy**

- **Autonomic** failure: fainting, erection failure, diarrhoea and constipation in turn
- **Weight loss** without a cause
- **Carpal tunnel on both sides**, years before
- Thick heart with **low voltage** on the ECG
- "CIDP" that does not respond

**Tests**: TTR gene. Exclude a monoclonal protein. Show amyloid in [[skin::fig:np-amyl-skin~Congo red in polarised light: amyloid is apple-green.]], fat, salivary gland or nerve if needed. A negative biopsy does not exclude it.

In Saudi genetic data the commonest known variant is **Val142Ile**, which mostly affects the heart.`, q: {q: 'Which history should make you test the TTR gene?', o: ['Both carpal tunnels operated, now fainting and numb feet', 'Tingling only while asleep on one arm', 'Numb feet after 25 years of diabetes, slow and even', 'A foot drop after a week in plaster'], a: 'Both carpal tunnels operated, now fainting and numb feet', w: 'Tendon amyloid comes years before nerve and heart disease.'}},
   {h: 'TTR amyloid: act early', v: {f: 'np-scinti', cap: 'Bone tracer scan: the heart is darker than the ribs (grade 3). It means TTR only after a monoclonal protein has been excluded.'}, p: `Treatment slows or stops the disease. It does not bring back dead axons, so **start at the first signs**.

- **Gene silencers** stop the liver making TTR. First choice for most: **vutrisiran** (25 mg under the skin every 3 months) or **eplontersen** (45 mg every 4 weeks). Patisiran is an older one, by vein. Give **vitamin A**, because TTR carries it.
- **Stabilisers** hold the protein together: **tafamidis**. If the neuropathy progresses, change to a silencer.
- Cardiologist from the start. Offer relatives a gene test and follow the carriers.

**AL amyloid** is a different disease: light chains from plasma cells, treated by a haematologist. Mixing them up costs lives.`, tool: {n: 'Try it: a "CIDP" that fails', d: 'Follow the clues from two carpal tunnels to the diagnosis.', h: 'lab.html#neurop/cases/c7'}},
   {h: 'Fabry disease', v: {f: 'np-angio', cap: 'Small dark red spots round the navel (angiokeratomas) in a boy of 12 with limb pain, deafness and kidney disease.'}, p: `Lack of the enzyme **alpha-galactosidase A**, on the X chromosome. Fat builds up in small nerve fibres, skin, kidney, heart and brain vessels.

**A child** with attacks of burning in hands and feet during **heat, fever or sport**, who hardly sweats. Often called rheumatism or growing pains. **An adult** with protein in the urine, a thick heart or a stroke at a young age.

**Look for** angiokeratomas and [[whorls in the cornea::fig:np-cornea~Faint whorled lines in the lower cornea. Amiodarone and chloroquine can do the same.]].

**Test**: enzyme level in men; the **GLA gene** in women, whose enzyme can be normal. Enzyme replacement is available in Saudi Arabia and works best before organs are scarred.`}],
  k: ['High arches, few complaints, family: CMT.', 'PMP22: extra copy CMT1A, missing copy HNPP.', 'Both carpal tunnels, autonomic failure, thick heart: TTR gene.', 'Burning hands and feet in a hot child who does not sweat: Fabry.'],
  x: [{q: 'A soldier wakes with a painless foot drop after sitting cross-legged. Last year his ulnar nerve failed for six weeks. The likely gene change is', o: ['Loss of one PMP22 copy', 'An extra PMP22 copy', 'A TTR variant', 'A GLA variant'], a: 'Loss of one PMP22 copy', w: 'HNPP: painless palsies after light pressure, in different nerves.'}, {q: 'Heart grade 3 on a bone tracer scan, neuropathy, and a kappa monoclonal protein. What next?', o: ['Haematologist and tissue diagnosis', 'Start vutrisiran today', 'Repeat the scan in a year', 'Diagnose TTR amyloid from the scan'], a: 'Haematologist and tissue diagnosis', w: 'With a monoclonal protein the scan cannot tell TTR from AL. AL is urgent.'}, {q: 'A woman with suspected Fabry disease has a normal enzyme level. You', o: ['Test the GLA gene', 'Exclude Fabry disease', 'Repeat the enzyme every month', 'Test only her sons'], a: 'Test the GLA gene', w: 'Women have two X chromosomes, so the level in blood can be normal.'}],
  r: [['DGAK and DGN consensus on TTR amyloid neuropathy (open access). Neurol Res Pract 2026', 'https://doi.org/10.1186/s42466-026-00521-4'], ['Advances in HNPP (open access). Front Neurol 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13631956/'], ['TTR variants in the Saudi population (open access). Hum Genomics 2021', 'https://doi.org/10.1186/s40246-021-00351-2'], ['Fabry disease: the Saudi perspective (open access). Ther Clin Risk Manag 2024', 'https://doi.org/10.2147/TCRM.S475744']]}]},

{n: 'Manage', d: 'Pain, feet, drugs and intensive care.', l: [
 {t: 'Treating neuropathy', m: 13, g: ['Treat neuropathic pain step by step', 'Protect a numb foot and spot a Charcot foot', 'Recognise drug, toxic and intensive care neuropathies'],
  s: [
   {h: 'Pain: one drug, a fair trial', v: {path: 'stt', cap: 'The pain pathway, from the cord to the cortex. Drugs for nerve pain work mainly in the cord and brain.'}, p: `Be honest: a good result is **a third to a half less pain**, not none. The number needed to treat (NNT) says how many people must take the drug for one to get that relief because of it. Paracetamol and ibuprofen do little here.

| First line | NNT | Watch |
| Tricyclics (amitriptyline) | about 5 | Heart rhythm, prostate, glaucoma, falls |
| SNRI (duloxetine) | about 7 | Nausea, liver disease |
| Gabapentin, pregabalin | about 9 | Sleepiness, oedema, kidney dose |

**How**: start low, raise weekly, judge after 8 to 12 weeks at an effective dose, stop what fails. Examples from UK practice: amitriptyline 10 mg at night, seldom above 75 mg; duloxetine 30 mg, then 60 mg a day. If one class fails, change to another or combine two.

**Second**: capsaicin or lidocaine on the skin. **Opioids**, tramadol included: avoid. With gabapentin or pregabalin they can stop breathing.

Treat **sleep and mood** as well.`, d: `Guidelines differ a little. The international pain group (NeuPSIG 2025) puts tricyclics, SNRIs and gabapentin or pregabalin first, skin treatments second, and botulinum toxin, magnetic stimulation and opioids last. The American diabetes and neurology guidelines also accept sodium channel blockers among the first choices for diabetic pain, and advise against opioids.`, q: {q: 'A man of 74 with heart block and an enlarged prostate has painful diabetic feet. The best first drug is', o: ['Duloxetine', 'Amitriptyline', 'Tramadol', 'Ibuprofen'], a: 'Duloxetine', w: 'Tricyclics are risky for his heart and bladder. Opioids are not advised, and anti-inflammatory drugs do not treat nerve pain.'}},
   {h: 'The numb foot', v: {f: 'np-ulcer', cap: 'A painless ulcer with a rim of hard skin under the big toe, where the load is greatest.'}, p: `| Risk | Check the feet |
| Sensation and pulses normal | Every year |
| Lost sensation **or** poor pulses | Every 6 to 12 months |
| Two of: lost sensation, poor pulses, deformity | Every 3 to 6 months |
| Earlier ulcer, amputation or kidney failure | Every 1 to 3 months |

**Teach**: look at both soles daily (mirror or family), feel inside the shoes, never walk barefoot, no hot water bottles, wash in water below 37 °C (use a thermometer). Hot sand and pavement burn numb feet, so ask about bare feet at the mosque, the beach and on pilgrimage.

**Ulcer**: take the load off, often with a [[total contact cast::fig:np-cast~A total contact cast spreads the load over the whole sole and leg.]]; clean it; treat infection; check the arteries.`},
   {h: 'Charcot foot', v: {f: 'np-charcot-ct', cap: 'CT of a late Charcot foot: the midfoot has broken and collapsed.'}, p: `A numb foot goes on walking on small fractures until the bones give way. Early on it is **red, warm and swollen**, with little pain and often **no wound**.

It is mistaken for cellulitis, gout or a clot.

! Red, warm, swollen, numb foot without a wound: **no weight on it from today**, X-ray, and the foot team urgently. A normal early X-ray does not exclude it; MRI does better.

Without treatment the arch collapses, and ulcers follow over the new [[pressure points::fig:np-charcot-feet~Late Charcot feet: broad and twisted, with small wounds.]].`, tool: {n: 'Try it: the hot swollen foot', d: 'Antibiotics have not helped. Decide what to do today.', h: 'lab.html#neurop/cases/c3'}},
   {h: 'Immune treatment, safely', v: {f: 'np-nodo-plexus', cap: 'Thick bright roots (neck A, lumbar B) in a nodopathy. The name of the disease decides the drug.'}, p: `| Disease | First | Avoid |
| CIDP | IVIg or steroids | Steroids if purely motor |
| Multifocal motor | IVIg | Steroids, plasma exchange |
| Nodopathy | Rituximab in many centres | Repeating IVIg that fails |
| Vasculitis | Steroids, often with a second drug | Waiting |
| [[Guillain-Barré::fig:gbs10~The ten steps of the Guillain-Barré guideline.]] | IVIg or plasma exchange | Steroids |

**IVIg**: headache and chills are common. Rare but serious: clots, kidney failure, aseptic meningitis. Give fluids, run it slowly, and take care in patients with heart, kidney or clotting disease.

**Before rituximab or long steroids**: hepatitis B, tuberculosis, vaccines, bone protection.`},
   {h: 'Drugs and poisons', v: {f: 'np-mees', cap: 'White Mees lines on the nails, one for each cycle of chemotherapy. Arsenic and thallium leave the same mark.'}, p: `Take a full drug history in every neuropathy. Ask for dates and total doses.

- **Chemotherapy**: platinum drugs, taxanes, vincristine, bortezomib. After **platinum** drugs numbness can go on getting worse for months after the last dose. No drug prevents it; cooling or compressing the hands during taxane infusions lowered the risk in one trial. Reduce, delay or change the drug; **duloxetine** helps the pain a little.
- **Others**: isoniazid (add pyridoxine in people at risk: diabetes, alcohol, pregnancy, HIV, kidney disease), metronidazole for weeks, long-term amiodarone, nitrous oxide.
- **Cancer immunotherapy** can start a fast immune neuropathy: treat as an emergency.
- **Lead**: [[wrist drop without numbness::fig:np-lead-wrist~Wrist drop from lead in a battery worker.]], battery work, some traditional remedies and kohl.
- **Arsenic, thallium**: vomiting first, then painful neuropathy. Thallium: hair falls out.`, q: {q: 'Numbness increases for two months after the last oxaliplatin dose, then stays the same. Explain this as', o: ['Known behaviour of platinum drugs', 'Return of the cancer until excluded by biopsy', 'A new CIDP that needs IVIg', 'Proof of diabetes'], a: 'Known behaviour of platinum drugs', w: 'It is called coasting. Look for other causes only if the pattern is odd or worsening goes on.'}},
   {h: 'Weak in intensive care', v: {f: 'np-cim-bx', cap: 'Critical illness myopathy: in B and C many muscle fibres are pale because they have lost myosin.'}, p: `After sepsis and ventilation about **one in four** patients wakes up weak. Limbs are floppy, the **face is spared**: pain makes the patient grimace while the limbs stay still. Weaning from the ventilator is slow.

- **Neuropathy**: sensory responses small or absent.
- **Myopathy**: sensory responses normal, motor responses small and wide. Often both.

**Score**: MRC sum score, six movements on each side, 0 to 5 each. Under **48 of 60** is significant weakness.

**First exclude**: a cord lesion, low phosphate or potassium, Guillain-Barré syndrome, myasthenia, leftover muscle relaxant.

**Help**: treat sepsis, less sedation, early safe movement. Of survivors of acute lung injury 36% were weak at discharge and 9% after two years.`}],
  k: ['One drug, low start, judge after 8 to 12 weeks. Avoid opioids.', 'Numb foot: daily look, right shoes, regular checks.', 'Red, warm, numb and no wound: Charcot, no weight today.', 'Weak after sepsis with a spared face: critical illness.'],
  x: [{q: 'Pregabalin helped a woman with painful neuropathy. Now her kidneys are failing and she is drowsy and falls. First', o: ['Lower the pregabalin dose', 'Add tramadol for the pain', 'Raise pregabalin at night', 'Order a brain biopsy'], a: 'Lower the pregabalin dose', w: 'It leaves through the kidney and builds up. Do not stop it suddenly, and look for other causes of drowsiness.'}, {q: 'A man on a ventilator for three weeks after sepsis cannot move his limbs. He grimaces when you press a nail bed. Sensory responses are normal, motor responses are small and wide. This is', o: ['Critical illness myopathy', 'Guillain-Barré syndrome', 'Brainstem stroke', 'Critical illness neuropathy alone'], a: 'Critical illness myopathy', w: 'Normal sensory responses point to muscle. The face is spared.'}, {q: 'Before R-CHOP (with vincristine) a man mentions that his father and brother have "clawed feet". You', o: ['Examine his feet, and warn oncology', 'Reassure him and start the treatment', 'Give vitamin B12 with every cycle', 'Refuse all chemotherapy'], a: 'Examine his feet, and warn oncology', w: 'In CMT1A vincristine can cause severe weakness. Another drug plan can be chosen.'}],
  r: [['Soliman et al. Drugs and neuromodulation for neuropathic pain (NeuPSIG). Lancet Neurol 2025', 'https://doi.org/10.1016/S1474-4422(25)00068-7'], ['Loprinzi et al. Chemotherapy-induced neuropathy: ASCO guideline. J Clin Oncol 2020', 'https://doi.org/10.1200/JCO.20.01399'], ['Latronico et al. Critical illness weakness (open access). Crit Care 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10644573/'], ['Milbourn et al. The Charcot foot (open access). J Clin Med 2026', 'https://doi.org/10.3390/jcm15051993']]}]}
]};
