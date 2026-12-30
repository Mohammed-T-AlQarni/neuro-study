/* Course: peripheral nerve, junction, muscle and motor neuron. */
(window.COURSES = window.COURSES || {}).periph = {n: 'Peripheral nerve and muscle', short: 'Peripheral', lead: 'Seven lectures: work out whether weakness comes from the anterior horn, root, plexus, nerve, junction or muscle, prove it with nerve studies, and treat what is urgent.',
note: 'Guillain-Barré treatment follows the ten-step international guideline (Leonhard et al., Nature Reviews Neurology 2019). Check drugs and doses against your local protocol.',
units: [
{n: 'Understand', d: 'The map from cord to muscle.', l: [
 {t: 'The map: seven places to look', m: 11, g: ['Name the seven levels from cord to muscle', 'Use sensation, reflexes and pattern to choose a level', 'Explain the dorsal root ganglion rule'],
  s: [
   {h: 'From cord to muscle', v: {f: 'os-nerve', cap: 'A nerve is a cable of fascicles. Below: a real cross-section.'}, p: `1. **Anterior horn cell**
2. **Root**
3. **Plexus**
4. **Single nerve**
5. **Many nerves** (polyneuropathy)
6. **Neuromuscular junction**
7. **Muscle**

First decide that it is peripheral at all: low tone, wasting, reduced reflexes, plantar down. Brisk reflexes send you back to the brain and cord.`},
   {h: 'Three questions', v: {f: 'os-plex', cap: 'Roots join, mix and leave as named nerves.'}, p: `| Level | Sensation | Reflexes | Weakness |
| Anterior horn | Normal | Low (brisk in ALS) | Patchy, wasting, fasciculations |
| Root | One dermatome, pain | That root lost | One myotome |
| Plexus | Patchy in one limb | Reduced | Several nerves in one limb |
| Single nerve | One nerve area | Usually normal | One nerve |
| Many nerves | Glove and stocking | Ankles lost first | Feet first |
| Junction | **Normal** | Normal | **Tires with use**; eyes, throat |
| Muscle | **Normal** | Normal till late | **Hips and shoulders** |

! **Is sensation normal?** This one question removes roots, plexus and nerves at once.`, q: {q: 'Trouble climbing stairs and washing her hair for three months. Sensation and reflexes are normal. Which level?', o: ['Muscle', 'Root', 'Polyneuropathy', 'Plexus'], a: 'Muscle', w: 'Proximal, symmetrical, with normal sensation. Check creatine kinase and thyroid function.'}},
   {h: 'The ganglion rule', v: {f: 'os-drg', cap: 'A real dorsal root ganglion: the cell bodies of sensory neurons, just outside the cord.'}, p: `The sensory cell body sits in the **dorsal root ganglion**, in the foramen.

- Lesion **before** it (root): the outer axon stays alive. The skin is numb, but the sensory response on testing is **normal**.
- Lesion **after** it (plexus or nerve): the axon dies. The response is **low or absent**.

This separates a root from a plexus lesion better than any scan.`},
   {h: 'How nerves are injured', v: {f: 'os-myelin', cap: 'Myelin or axon: the difference decides how fast recovery comes.'}, p: `| Injury | Damage | Recovery |
| Neurapraxia | Myelin only | Weeks to 3 months, full |
| Axonotmesis | Axon cut, sheath intact | 1 mm a day |
| Neurotmesis | Whole nerve cut | None without surgery |

At 1 mm a day, a nerve cut at the elbow needs about a year to reach the hand. Muscle without a nerve for 12 to 18 months cannot be rescued. Refer cut nerves early.`, tool: {n: 'Try it: the level finder', d: 'Enter sensation, weakness, reflexes and fatigue, and see which level fits best.', h: 'periph.html#where'}}],
  k: ['Seven levels: horn, root, plexus, nerve, nerves, junction, muscle.', 'Normal sensation: horn, junction or muscle.', 'Numb skin with a normal sensory response: root.', 'Axons grow 1 mm a day.'],
  x: [{q: 'Drooping eyelids by evening, normal sensation and reflexes. Which level?', o: ['Neuromuscular junction', 'Muscle', 'Anterior horn', 'Cranial nerve root'], a: 'Neuromuscular junction', w: 'Fatigue with use is the clue.'}, {q: 'Numb fifth finger, and the ulnar sensory response is normal. The lesion is at the', o: ['C8 root', 'Ulnar nerve at the elbow', 'Lower trunk of the plexus', 'Ulnar nerve at the wrist'], a: 'C8 root', w: 'A normal response with numb skin puts the lesion before the ganglion.'}, {q: 'Wasting and fasciculations with brisk reflexes and normal sensation suggest', o: ['Motor neuron disease', 'Polyneuropathy', 'Myopathy', 'Myasthenia'], a: 'Motor neuron disease', w: 'Upper and lower motor neuron signs together, no sensory loss.'}]},
 {t: 'Roots: neck and back', m: 11, g: ['Recognise the common root syndromes', 'Spot the emergency', 'Choose conservative care or surgery'],
  s: [
   {h: 'What a root lesion feels like', v: {f: 'os-derm', cap: 'Pain and numbness follow the dermatome.'}, p: `Sharp pain shooting down the limb, worse with cough and neck or back movement, numbness in a **strip**, weakness of one myotome, and one lost reflex.

Tests: **Spurling** (extend and turn the neck to the sore side) and **straight-leg raise** (pain below the knee before 60 degrees).`},
   {h: 'Arm roots', v: {f: 'cervdisc', cap: 'Neck MRI: with extension (d to f) a disc narrows the right C6 foramen (arrow).'}, p: `| Root | Disc | Weak | Reflex | Numb |
| C5 | C4/5 | Shoulder abduction | Biceps | Outer arm |
| C6 | C5/6 | Elbow flexion, wrist extension | Brachioradialis | Thumb |
| **C7** | C6/7 | Elbow extension | Triceps | Middle finger |
| C8 | C7/T1 | Finger flexion | None | Little finger |

C7 is the commonest.

! With any neck problem look at the **legs**: stiff gait, brisk knees and upgoing plantars mean the **cord** is squeezed (cervical myelopathy). That needs a surgeon, not physiotherapy.`},
   {h: 'Leg roots', v: {f: 'lumbdisc', cap: 'Lumbar MRI: a piece of disc at L4/5.'}, p: `| Root | Disc | Weak | Reflex | Numb |
| L4 | L3/4 | Knee extension | Knee | Inner shin |
| **L5** | L4/5 | Big toe up, foot in and out, hip abduction | None | Top of foot |
| **S1** | L5/S1 | Tiptoe | Ankle | Little toe, sole |

A disc usually hits the root **leaving below it**: L4/5 takes L5.

**Foot drop: L5 or common fibular nerve?** Test **inversion** (tibialis posterior, tibial nerve). Weak: L5. Strong: fibular nerve.`, q: {q: 'Foot drop. Inversion is strong, eversion is weak, the back does not hurt. The lesion is', o: ['Common fibular nerve', 'L5 root', 'S1 root', 'Sciatic nerve'], a: 'Common fibular nerve', w: 'Inversion uses the tibial nerve with L5 fibres. If it is spared, the root is fine.'}},
   {h: 'The emergency', v: {f: 'lumbdisc', cap: 'Everything below L2 is roots: a large central disc can crush them all.'}, p: `**Cauda equina syndrome.** Ask every patient with back pain: numb when you wipe? Trouble starting or holding urine? Both legs? Loss of sexual function?

If yes: test perianal sensation and anal tone, measure residual urine, and get an **MRI the same day**. Surgery early gives the bladder its best chance.

Other red flags: cancer, fever, injected drugs, steroids, weight loss, trauma, age under 20 or over 50 with new pain.`},
   {h: 'Treatment', v: {f: 'os-pain', cap: 'Most disc pain settles without surgery.'}, p: `Nine in ten improve within 6 to 12 weeks. Stay active, simple painkillers, physiotherapy. **MRI is not needed** in the first 6 weeks without red flags or progressive weakness: discs bulge in many healthy people.

Surgery: cauda equina, myelopathy, **progressive** weakness, or severe pain beyond 6 to 12 weeks with a matching MRI. It relieves pain faster; at one to two years results are similar.`}],
  k: ['C7, L5 and S1 are the common ones.', 'L4/5 disc hits L5.', 'Foot drop: strong inversion means the fibular nerve.', 'Saddle numbness or retention: MRI today.'],
  x: [{q: 'Weak elbow extension, lost triceps jerk, numb middle finger', o: ['C7', 'C6', 'C8', 'C5'], a: 'C7', w: 'Usually a C6/7 disc.'}, {q: 'Neck pain with clumsy hands, stiff legs and brisk knee jerks. Next', o: ['Urgent cervical MRI and surgical opinion', 'Physiotherapy', 'Nerve conduction only', 'Lumbar MRI'], a: 'Urgent cervical MRI and surgical opinion', w: 'Cervical myelopathy gets worse in steps and does not recover well once lost.'}, {q: 'Sciatica for 10 days, normal power and bladder. You', o: ['Reassure, painkillers, keep moving', 'Order an MRI today', 'Refer for surgery', 'Advise bed rest'], a: 'Reassure, painkillers, keep moving', w: 'No red flags. Bed rest slows recovery.'}]},
 {t: 'Plexus and single nerves', m: 12, g: ['Recognise the common entrapments', 'Separate them from root lesions', 'Know the plexus syndromes'],
  s: [
   {h: 'Median nerve: carpal tunnel', v: {img: 'img/pn_ulimb_cut.svg', cap: 'Skin areas of the arm nerves.', src: 'Gray\'s Anatomy (1918), vectorised by Fred the Oyster. Public domain'}, p: `Tingling of thumb, index and middle finger, **worse at night**, shaken away. Weak **thumb abduction**, wasted thenar pad late. The palm over the thenar pad is **spared**, because its branch passes above the tunnel.

Look for: pregnancy, hypothyroidism, diabetes, rheumatoid arthritis, amyloid (often years before heart failure).

**Night splint**, then steroid injection, then decompression if there is weakness, wasting or no relief.`},
   {h: 'Ulnar nerve', v: {img: 'img/pn_gray808.png', cap: 'The brachial plexus in the neck.', src: 'Gray\'s Anatomy (1918), Fig. 808. Public domain'}, p: `Usually at the **elbow**. Numb little finger and half the ring finger, front **and back**. Weak finger spreading, **Froment sign** (the thumb bends to hold paper), claw of the last two fingers.

**Ulnar or C8/T1?** The thumb abductor (median nerve, T1) is weak in a root or lower plexus lesion and normal in an ulnar lesion.`},
   {h: 'Radial nerve', v: {img: 'img/pn_bplexus.svg', cap: 'From roots to nerves.', src: 'After Gray\'s Anatomy (1918), Mattopaedia and others. Public domain'}, p: `**Wrist drop** after sleeping with the arm over a chair: the spiral groove. Triceps is **spared**. Numb patch over the first web space. Usually myelin only: recovers in 6 to 12 weeks with a splint.

Finger drop **without** numbness: the posterior interosseous branch.`, q: {q: 'Wrist drop with weak triceps and a lost triceps jerk. The lesion is', o: ['Above the spiral groove, or C7', 'At the spiral groove', 'At the wrist', 'Posterior interosseous nerve'], a: 'Above the spiral groove, or C7', w: 'Triceps is supplied before the groove. Think of the axilla (crutches) or the C7 root.'}},
   {h: 'The leg', v: {img: 'img/pn_gray832.png', cap: 'The common fibular nerve winds round the head of the fibula, just under the skin.', src: 'Gray\'s Anatomy (1918), Fig. 832. Public domain'}, p: `| Nerve | Story |
| Common fibular | Foot drop after leg crossing, weight loss, plaster cast |
| Lateral cutaneous of thigh | Burning outer thigh, no weakness; tight belt, pregnancy |
| Femoral | Weak knee extension, lost knee jerk; psoas bleed on anticoagulants |
| Sciatic | Foot drop **and** weak hamstrings; injection, hip surgery |`},
   {h: 'Plexus', v: {img: 'img/pn_bplexus.svg', cap: 'Upper trunk C5 to C6, lower trunk C8 to T1.', src: 'After Gray\'s Anatomy (1918), Mattopaedia and others. Public domain'}, p: `- **Upper trunk (Erb)**: arm hangs, turned in; birth or motorcycle injury.
- **Lower trunk (Klumpke)**: weak hand, sometimes Horner.
- **Neuralgic amyotrophy**: severe shoulder pain for days, then wasting as the pain fades.
- **Pancoast tumour**: pain, weak hand, Horner.
- **Radiation**: painless, slow, years later. **Cancer**: painful, faster.
- **Diabetic amyotrophy**: thigh pain, wasting, weight loss.`, tool: {n: 'Try it: twelve patients', d: 'Work through the bedside cases. Name the level first, then the nerve.', h: 'periph.html#cases'}}],
  k: ['Night tingling with a spared thenar palm: carpal tunnel.', 'Ulnar spares the thumb abductor; C8/T1 does not.', 'Spiral groove spares triceps.', 'Pain then wasting of the shoulder: neuralgic amyotrophy.'],
  x: [{q: 'First treatment for mild carpal tunnel syndrome', o: ['Wrist splint at night', 'Surgery', 'Oral opioids', 'Cervical collar'], a: 'Wrist splint at night', w: 'Six weeks or so. Refer at once if there is wasting or constant numbness.'}, {q: 'Numb little finger, weak finger spreading AND weak thumb abduction. The lesion is', o: ['C8/T1 root or lower trunk', 'Ulnar at the elbow', 'Median at the wrist', 'Radial nerve'], a: 'C8/T1 root or lower trunk', w: 'Two nerves, one root level.'}, {q: 'Burning outer thigh in late pregnancy, normal power and knee jerk', o: ['Lateral cutaneous nerve of the thigh', 'L2 root', 'Femoral nerve', 'Obturator nerve'], a: 'Lateral cutaneous nerve of the thigh', w: 'Meralgia paraesthetica. It has no motor fibres. Loosen clothing and reassure.'}]}]},

{n: 'Diagnose', d: 'Nerve conduction studies and EMG.', l: [
 {t: 'Nerve conduction and EMG', m: 13, g: ['Read amplitude, velocity and block', 'Tell axonal from demyelinating disease', 'Explain EMG and repetitive stimulation'],
  s: [
   {h: 'Two tests', v: {f: 'ncs', cap: 'Real motor studies. Each row stimulates the nerve at a different point; the later rows show a smaller, spread-out response.'}, p: `**Nerve conduction**: shock a nerve and record.

- **CMAP**: over the muscle. Size is in millivolts.
- **SNAP**: over a sensory nerve. Size is in microvolts.

**EMG**: a needle in the muscle, first at rest, then on effort.

Warm the limb first. A cold hand looks like demyelination.`},
   {h: 'Axon or myelin?', v: {f: 'ncs', cap: 'Compare the size and shape of the wave from the top row down.'}, p: `| | Axonal | Demyelinating |
| Amplitude | **Low** | Normal or reduced |
| Velocity | Near normal | **Slow** (arm under about 38 m/s, leg under about 30) |
| Distal latency | Near normal | Long |
| Block, dispersion | No | Yes, if acquired |
| Examples | Diabetes, alcohol, drugs | GBS, CIDP, Charcot-Marie-Tooth 1 |

**Uniform** slowing in every nerve suggests an inherited disease. **Patchy** slowing with block suggests an acquired, treatable one.`, q: {q: 'Velocities are 25 m/s in some arm nerves and normal in others, with conduction block. This is', o: ['An acquired demyelinating neuropathy', 'An axonal neuropathy', 'Charcot-Marie-Tooth 1', 'A myopathy'], a: 'An acquired demyelinating neuropathy', w: 'Patchy with block: GBS if days to weeks, CIDP if over eight weeks.'}},
   {h: 'EMG', v: {f: 'emg', cap: 'Needle EMG in an inflammatory myopathy: fibrillation at rest (A) and early recruitment of many small units (B).'}, p: `| | Nerve disease | Muscle disease |
| At rest | Fibrillations, positive waves | Sometimes, in myositis |
| Units | **Large**, long | **Small**, short |
| Recruitment | Few units, firing fast | Many units, too early |

**Fibrillations** take 2 to 3 weeks to appear. An EMG on day 2 after an injury can be normal.

**Fasciculations** are whole units firing alone. With weakness they suggest ALS; without weakness they are usually harmless.`},
   {h: 'The junction', v: {f: 'rns-dec', cap: 'Repeated shocks: the response shrinks with each one (decrement).'}, p: `| | Myasthenia | Lambert-Eaton |
| First response | Normal | **Small** |
| 3 Hz | Falls over 10% | Falls |
| After 10 s of effort or fast rates | Little change | **Doubles** |

**Single-fibre EMG** is the most sensitive test for myasthenia, and the least specific.`},
   {h: 'What the test cannot tell you', v: {f: 'rns-inc', cap: 'Fast stimulation: the response grows, which points to the nerve side of the junction.'}, p: `- **Small fibre neuropathy**: burning feet, normal studies. Diagnose with a skin biopsy.
- **Very early GBS**: can be normal in the first week. Treat the patient.
- **Purely sensory root pain**: normal.

Ask a question on the form: "L5 root or fibular nerve?" gets a better answer than "leg weakness".`, tool: {n: 'Try it: read seven reports', d: 'Read each report and choose the diagnosis.', h: 'periph.html#ncs'}}],
  k: ['Low amplitude: axon. Slow or blocked: myelin.', 'Patchy slowing with block is treatable.', 'Large units: nerve. Small units: muscle.', 'Decrement: myasthenia. Increment: Lambert-Eaton.'],
  x: [{q: 'EMG shows large, long units and few of them firing fast. This means', o: ['Chronic nerve damage with repair', 'Myopathy', 'Myasthenia', 'Normal muscle'], a: 'Chronic nerve damage with repair', w: 'Surviving neurons adopt orphan fibres, so units grow.'}, {q: 'When is EMG most useful after an acute nerve injury?', o: ['About 3 weeks', 'Day 1', 'Day 3', 'After a year'], a: 'About 3 weeks', w: 'Fibrillations need time to appear.'}, {q: 'Burning feet with normal reflexes and normal conduction. Consider', o: ['Small fibre neuropathy', 'GBS', 'Myasthenia', 'S1 root lesion'], a: 'Small fibre neuropathy', w: 'Conduction studies see only large fibres. Check glucose tolerance first.'}]}]},

{n: 'Manage', d: 'Neuropathy, junction, muscle, motor neuron.', l: [
 {t: 'Polyneuropathy and Guillain-Barré syndrome', m: 14, g: ['Work up a chronic neuropathy sensibly', 'Recognise GBS and measure breathing', 'Start the right treatment'],
  s: [
   {h: 'The slow common kind', v: {f: 'os-derm', cap: 'Length-dependent loss begins at the toes and climbs.'}, p: `Numb, burning feet, then hands: **length-dependent axonal neuropathy**.

**First tests**: glucose and HbA1c, vitamin B12, kidney, liver and thyroid function, blood count, **serum protein electrophoresis**. Ask about alcohol and drugs (chemotherapy, isoniazid, metronidazole, amiodarone, nitrous oxide).

These find most causes. About a quarter stay unexplained.

**Pain**: duloxetine, amitriptyline, pregabalin or gabapentin. Avoid opioids. **Feet**: daily checks and proper shoes prevent amputations.`},
   {h: 'When it is not ordinary', v: {f: 'ncs', cap: 'Conduction studies sort treatable neuropathies from the rest.'}, p: `Refer quickly if it is:

- **Fast**: days to weeks (GBS, vasculitis, porphyria)
- **Patchy**: one nerve after another (**vasculitis**, leprosy)
- **Weakness first**, or arms first
- **Demyelinating**: **CIDP** progresses over more than 8 weeks and responds to IVIg, steroids or plasma exchange
- With weight loss, autonomic failure (amyloid, POEMS)`},
   {h: 'Guillain-Barré: recognise it', v: {f: 'gbs10', cap: 'The ten steps of the international guideline.'}, p: `Weakness climbing over **days** in both legs, reflexes fading, tingling, **back pain**, facial weakness. Often 1 to 3 weeks after diarrhoea (*Campylobacter*) or a chest infection. It peaks within **2 weeks** in most and by 4 weeks in nearly all.

**CSF**: high protein, normal cells. Protein is **normal in 30 to 50% in the first week**, so do not wait for it. More than 50 cells: think of HIV, Lyme, lymphoma.

**Miller Fisher variant**: eye movement palsy, ataxia, no reflexes; anti-GQ1b.

! A **sensory level**, bladder failure at the start, or brisk reflexes: image the **cord** now.`, q: {q: 'Legs weak for 4 days, absent reflexes, tingling, normal CSF protein. The best conclusion is', o: ['GBS is still likely; treat on clinical grounds', 'GBS is excluded', 'Repeat CSF in a month', 'It is functional'], a: 'GBS is still likely; treat on clinical grounds', w: 'Protein often rises only in the second week.'}},
   {h: 'GBS: keep them alive', v: {f: 'gbs10', cap: 'Steps 3 to 7 are about breathing, heart rhythm and complications.'}, p: `About **20%** need a ventilator, sometimes without looking breathless.

- **Vital capacity** every 4 to 6 hours. ICU if under **20 mL/kg**, or falling by 30%, or the patient cannot **count to 15 in one breath**. Oxygen saturation falls too late to help.
- **Heart monitor**: swings of pulse and pressure.
- Swallowing, pain, clots, eyes, pressure areas, bladder.

**Treat** if the patient cannot walk 10 metres unaided (or is worsening fast), within 2 to 4 weeks:

- **IVIg 0.4 g/kg daily for 5 days**, or
- **Plasma exchange**, about 5 sessions. Equal effect.
- **No steroids**: they do not help.
- Not both, and a second IVIg course has shown no benefit.

60 to 80% walk alone at six months. Death occurs in 3 to 10%.`}],
  k: ['Glucose, B12, protein electrophoresis first.', 'Fast, patchy, weak-first or demyelinating: refer now.', 'GBS: measure vital capacity, not saturation.', 'IVIg or plasma exchange; never steroids.'],
  x: [{q: 'Which bedside value best warns of respiratory failure in GBS?', o: ['Vital capacity', 'Oxygen saturation', 'Respiratory rate alone', 'Chest X-ray'], a: 'Vital capacity', w: 'Also single-breath counting. Saturation drops at the very end.'}, {q: 'Wrist drop last week, foot drop on the other side today, weight loss and purpura. Suspect', o: ['Vasculitic neuropathy', 'Diabetes', 'GBS', 'ALS'], a: 'Vasculitic neuropathy', w: 'Mononeuritis multiplex. Nerve biopsy and early steroids save axons.'}, {q: 'Double vision, unsteady gait and absent reflexes after a cold', o: ['Miller Fisher syndrome', 'Myasthenia gravis', 'Botulism', 'MS'], a: 'Miller Fisher syndrome', w: 'Check anti-GQ1b and watch for spread to limbs or breathing.'}],
  r: [['Leonhard et al. Diagnosis and management of GBS in ten steps (open access)', 'https://doi.org/10.1038/s41582-019-0250-9']]},
 {t: 'Myasthenia gravis', m: 12, g: ['Diagnose myasthenia at the bedside and in the laboratory', 'Build a treatment plan', 'Handle a crisis'],
  s: [
   {h: 'The picture', v: {f: 'ice', cap: 'Drooping lid (A), two minutes of ice (B), improved lid (C): the ice pack test.'}, p: `**Weakness that changes**: worse with use and in the evening, better after rest. Pupils, sensation and reflexes are normal.

Starts in the **eyes** in more than half: drooping lids, double vision. Then chewing, swallowing, speech, neck, shoulders, breathing. Two peaks: young women, older men.

**Bedside**: look up for a minute; count aloud to 50; **ice pack** on the lid for 2 minutes.`},
   {h: 'Prove it', v: {f: 'nmj-mg', cap: 'Antibodies block the receptor and call in complement, which destroys the folds.'}, p: `1. **AChR antibodies**: about 85% of generalised, 50% of purely ocular disease.
2. If negative, **MuSK antibodies** (more throat and neck, less help from pyridostigmine), then LRP4.
3. If negative, **repetitive stimulation**, then single-fibre EMG.
4. **CT chest in everyone**: thymoma in 10 to 15%.
5. Thyroid function.`, q: {q: 'A positive AChR antibody test. Which scan does every patient need?', o: ['CT chest', 'MRI brain', 'PET whole body', 'Bone scan'], a: 'CT chest', w: 'To find a thymoma, which should be removed.'}},
   {h: 'Treatment', v: {f: 'nmj-mg', cap: 'Each drug acts at a different step of this picture.'}, p: `| Step | Treatment |
| Symptoms | **Pyridostigmine** 30 to 60 mg, 3 to 5 times a day. Side effects: cramps, diarrhoea |
| Immune, first | **Prednisolone**, started low and raised slowly; it can worsen myasthenia in the first 2 weeks |
| Immune, long term | Azathioprine or mycophenolate; takes 6 to 12 months |
| Surgery | **Thymectomy**: any thymoma; also AChR-positive generalised disease under about 50 to 65 |
| Fast newer drugs | FcRn blockers (efgartigimod, rozanolixizumab); complement inhibitors (ravulizumab, zilucoplan), for AChR-positive disease |
| MuSK disease | Rituximab early; thymectomy does not help |

Complement inhibitors need **meningococcal vaccination** first.`},
   {h: 'Drugs that can harm', v: {f: 'os-nmj', cap: 'Anything that weakens release or the receptor uses up the last reserve.'}, p: `Avoid or use with great care:

- **Antibiotics**: aminoglycosides, macrolides, **fluoroquinolones**
- **Magnesium** IV
- Beta-blockers, some antiarrhythmics
- **Checkpoint inhibitors** (cancer drugs that can also start myasthenia)
- Muscle relaxants at operation

! Give every patient a written list and tell them to show it to every doctor and dentist.`},
   {h: 'Crisis', v: {f: 'rns-dec', cap: 'The junction fails with repeated use. The diaphragm is a muscle that never rests.'}, p: `**Weakness of breathing or swallowing.** Triggers: infection, new drug, surgery, missed doses, starting high-dose steroids.

1. ICU. **Vital capacity** every few hours. Ventilate early.
2. **Stop pyridostigmine** if intubated: it increases secretions.
3. **IVIg 2 g/kg over 2 to 5 days or plasma exchange.**
4. Treat the trigger. Add steroids once breathing is supported.

**Lambert-Eaton syndrome**: weak thighs, dry mouth, reflexes that return after effort. Half have **small cell lung cancer**. Treat with amifampridine and the cancer.`}],
  k: ['Changes with use; pupils and sensation normal.', 'AChR, then MuSK, then nerve studies; CT chest for all.', 'Pyridostigmine for symptoms, steroids and steroid-sparing drugs for the disease.', 'Crisis: ICU, IVIg or plasma exchange, find the trigger.'],
  x: [{q: 'A myasthenia patient has pneumonia. Which antibiotic is best avoided?', o: ['Ciprofloxacin', 'Ceftriaxone', 'Amoxicillin', 'Doxycycline'], a: 'Ciprofloxacin', w: 'Fluoroquinolones, macrolides and aminoglycosides can provoke a crisis.'}, {q: 'Which finding does NOT fit myasthenia?', o: ['A large unreactive pupil', 'Double vision', 'Weak neck flexion', 'Fading voice'], a: 'A large unreactive pupil', w: 'The pupil is spared. Think of the third nerve or botulism.'}, {q: 'High-dose prednisolone started today in bulbar myasthenia. The early risk is', o: ['Temporary worsening', 'Rash', 'Seizure', 'Low glucose'], a: 'Temporary worsening', w: 'In the first two weeks. Start low, or in hospital with IVIg or exchange.'}],
  r: [['Generalised myasthenia with AChR antibodies: guidance for treatment (open access)', 'https://doi.org/10.1111/ene.16229'], ['Myasthenia gravis in 2025 (open access)', 'https://doi.org/10.1007/s00415-025-12922-7']]},
 {t: 'Muscle disease and motor neuron disease', m: 12, g: ['Investigate proximal weakness', 'Treat the myopathies that can be treated', 'Recognise ALS early and support the patient'],
  s: [
   {h: 'Think muscle', v: {f: 'os-contract', cap: 'The chain from nerve signal to contraction. Myopathies break its last links.'}, p: `Cannot climb stairs, rise from a low chair or wash the hair. Sensation normal.

**First tests**: **creatine kinase**, thyroid, potassium, calcium, vitamin D, ESR or CRP. ALT and AST rise in muscle disease too: check CK before you blame the liver.

| Story | Think of |
| Weeks to months, rash on lids and knuckles | Dermatomyositis |
| On a statin, CK very high, does not settle | Immune-mediated necrotising myopathy (anti-HMGCR) |
| Steroids for months, CK normal | Steroid myopathy |
| Over 50, weak finger flexors and thighs, falls | Inclusion body myositis |
| Boy, waddling, big calves | Duchenne dystrophy |
| Attacks of paralysis, young Asian man | Thyrotoxic periodic paralysis |`},
   {h: 'Treat what can be treated', v: {f: 'emg', cap: 'Early recruitment of small units on EMG supports myopathy.'}, p: `- **Statin**: stop it. Weakness and CK should settle within weeks. If not, test anti-HMGCR.
- **Inflammatory myopathy**: prednisolone about 1 mg/kg plus azathioprine, methotrexate or IVIg. In adults with dermatomyositis **look for cancer**. Check lungs and swallowing.
- **Inclusion body myositis**: does not respond to steroids. Exercise and swallowing support.

! **CK over about 5 times normal with dark urine is rhabdomyolysis**: fluids, potassium, ECG and kidney function now.`, q: {q: 'A statin was stopped three months ago. CK is still 9,000 and weakness is worse. Test', o: ['Anti-HMGCR antibodies', 'Vitamin D only', 'AChR antibodies', 'Repeat CK in a year'], a: 'Anti-HMGCR antibodies', w: 'Immune-mediated necrotising myopathy goes on after the drug is stopped and needs immunotherapy.'}},
   {h: 'ALS: recognise it', v: {f: 'als', cap: 'The Gold Coast criteria: progressive motor loss, with upper and lower motor neuron signs in one region or lower signs in two, and other causes excluded.'}, p: `**Painless, progressive** weakness starting in one hand, one foot or the speech, spreading to the next region. **Wasted muscle with brisk reflexes** in the same limb. Fasciculating tongue. Sensation, eye movements and bladder are spared.

Up to half have some change in thinking or behaviour; 10 to 15% have frontotemporal dementia.`},
   {h: 'ALS: exclude and explain', v: {f: 'cervdisc', cap: 'Always image the neck: a cervical cord and root problem can copy ALS.'}, p: `Exclude: **cervical myeloradiculopathy** (MRI), **multifocal motor neuropathy** (conduction block, treatable with IVIg), Kennedy disease, thyrotoxicosis, B12 and copper deficiency, inclusion body myositis.

Offer a **genetic test**: about 10% are familial, and SOD1 disease has its own drug.

Tell the diagnosis in person, with time, with family, and with a next appointment.`},
   {h: 'ALS: what helps', v: {f: 'als', cap: 'Early diagnosis opens the way to a clinic, breathing support and trials.'}, p: `- **Riluzole**: some months of extra survival.
- **Tofersen** for SOD1. **Edaravone** in some countries.
- **Non-invasive ventilation**: more survival benefit than any drug, and better sleep. Ask about morning headache and measure sitting and lying vital capacity.
- **Feeding tube** before vital capacity falls below about half.
- **Specialist multidisciplinary clinic**: longer and better life.
- Treat saliva, cramps, spasticity, low mood; talk early about wishes and palliative care.

Median survival is 2 to 4 years from onset; one in ten lives beyond ten years.`, tool: {n: 'Finish: drills', d: 'Quick rounds on roots, nerves and levels. Aim for nine out of ten.', h: 'periph.html#drills'}}],
  k: ['Proximal weakness, normal sensation: CK first.', 'High ALT with weakness: check CK.', 'Wasting with brisk reflexes in one limb: ALS until excluded.', 'In ALS, ventilation and a good clinic help more than drugs.'],
  x: [{q: 'Purple eyelids, knuckle rash, weak hips and high CK in a 60-year-old. Besides treatment, look for', o: ['Cancer', 'Tuberculosis', 'Stroke', 'Gout'], a: 'Cancer', w: 'Dermatomyositis in adults carries a raised cancer risk, highest in the first years.'}, {q: 'Weak wasted hand, no numbness, conduction block in two motor nerves. Treat with', o: ['IVIg', 'Riluzole', 'Steroids', 'Surgery'], a: 'IVIg', w: 'Multifocal motor neuropathy. Steroids can worsen it.'}, {q: 'Which intervention adds most survival in ALS with breathing weakness?', o: ['Non-invasive ventilation', 'Vitamin E', 'Pyridostigmine', 'Oxygen alone'], a: 'Non-invasive ventilation', w: 'Oxygen alone can raise carbon dioxide.'}]}]}
]};
