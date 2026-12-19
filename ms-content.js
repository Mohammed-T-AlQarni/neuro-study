/* MS module content. Criteria: 2024 revisions of the McDonald criteria (Montalban et al., Lancet Neurol 2025),
   as summarised in open reviews; mimics: Solomon et al. 2023, Wingerchuk et al. 2015, Banwell et al. 2023. */
window.MS = {
  loc: {
    pv: {n: 'Periventricular', c: [255, 107, 107], d: 'Touches the wall of a lateral ventricle. Typical MS lesions here are ovoid and point away from the ventricle (Dawson fingers). Lesions on the underside of the corpus callosum count here too.'},
    jc: {n: 'Juxtacortical or cortical', c: [110, 195, 255], d: 'Touches the cortex, with no white matter between, or lies in the cortex itself. Cortical lesions are hard to see on routine MRI.'},
    it: {n: 'Infratentorial', c: [255, 216, 77], d: 'Brainstem, middle cerebellar peduncle or cerebellum. MS likes the floor of the fourth ventricle and the surface of the pons.'},
    dw: {n: 'Deep white matter', c: [120, 230, 150], d: 'In the white matter but touching neither the ventricles nor the cortex. These do not count towards dissemination in space.'},
  },

  /* ---------- McDonald 2024 walkthrough ---------- */
  pres: [
    {id: 'attack', n: 'Typical attack', d: 'Optic neuritis, partial myelitis or a brainstem or cerebellar syndrome lasting at least 24 hours, without fever or infection.'},
    {id: 'prog', n: 'Progression from onset', d: 'Objective worsening of disability over at least 12 months without relapses (what used to be called primary progressive).'},
    {id: 'nonspec', n: 'Symptoms not specific for MS', d: 'Symptoms that are not a clear attack or progression, such as fatigue, headache or vague sensory complaints.'},
    {id: 'none', n: 'No symptoms (incidental MRI)', d: 'Radiologically isolated syndrome: MRI done for another reason shows lesions typical of MS.'},
  ],
  places: [
    {id: 'pv', n: 'Periventricular'},
    {id: 'jc', n: 'Juxtacortical or cortical'},
    {id: 'it', n: 'Infratentorial'},
    {id: 'sc', n: 'Spinal cord'},
    {id: 'on', n: 'Optic nerve', d: 'New in 2024. Shown by orbital MRI, OCT (inter-eye difference of at least 6 µm in the RNFL or 4 µm in the GCIPL) or a delayed VEP, with no better explanation.'},
  ],
  extras: [
    {id: 'dit', n: 'Dissemination in time', d: 'Enhancing and non-enhancing lesions on the same scan, a new lesion on a later scan, or a second clinical attack.'},
    {id: 'csf', n: 'Positive CSF', d: 'CSF-specific oligoclonal bands, or a raised kappa free light chain (kFLC) index. Either counts; the IgG index alone does not.'},
    {id: 'cvs', n: 'Central vein sign (Select 6)', d: 'On susceptibility MRI, at least 6 lesions show a central vein, or most lesions do if there are fewer than 10.'},
    {id: 'prl', n: 'Paramagnetic rim lesion', d: 'At least one lesion with a dark rim on susceptibility (phase) MRI: a chronic active lesion. Very specific, less sensitive.'},
  ],
  flags: [
    {id: 'age', n: 'Age 50 or over'},
    {id: 'vasc', n: 'Vascular risk factors or migraine', d: 'Hypertension, diabetes, high cholesterol, smoking, or a headache disorder: all cause white spots of their own.'},
    {id: 'child', n: 'Child (under 18)'},
    {id: 'redflag', n: 'A red flag for another disease', d: 'See the Mimics tab. The criteria only apply once a better explanation has been looked for.'},
  ],

  /* practice: run the walkthrough, then compare */
  practice: [
    {t: 'Blurred eye', s: 'A 27-year-old woman has 5 days of painful blurring of the right eye. MRI shows periventricular and juxtacortical lesions; one is enhancing, others are not.', set: {pres: 'attack', pl: ['pv', 'jc', 'on'], ex: ['dit']}, a: 'MS', why: 'Typical attack, 3 locations counting the optic nerve, and dissemination in time on one scan (enhancing plus non-enhancing lesions). Two or three locations need any one of DIT, CSF or CVS.'},
    {t: 'Numb legs', s: 'A 31-year-old man has 2 weeks of numbness rising to the waist. MRI shows one short cervical cord lesion and one periventricular lesion; nothing enhances. CSF has oligoclonal bands.', set: {pres: 'attack', pl: ['sc', 'pv'], ex: ['csf']}, a: 'MS', why: 'Two locations (cord and periventricular) plus positive CSF. Positive CSF can stand in for dissemination in time.'},
    {t: 'One spot only', s: 'A 35-year-old woman has a brainstem attack with a single pontine lesion. Nothing enhances, CSF bands are negative and no CVS or PRL imaging was done.', set: {pres: 'attack', pl: ['it'], ex: []}, a: 'Not yet', why: 'Only one location. MS would need DIT or positive CSF and also a central vein sign or a paramagnetic rim lesion. Follow up with repeat MRI.'},
    {t: 'Everywhere', s: 'A 24-year-old has optic neuritis. MRI shows periventricular, juxtacortical, infratentorial and spinal cord lesions, none enhancing.', set: {pres: 'attack', pl: ['pv', 'jc', 'it', 'sc', 'on'], ex: []}, a: 'MS', why: 'With a typical attack, lesions in 4 or 5 locations are enough on their own: no DIT, CSF or CVS needed.'},
    {t: 'Slow legs', s: 'A 48-year-old has had steadily worsening leg stiffness for 2 years with no relapses. MRI shows 3 cord lesions and few brain lesions. CSF has oligoclonal bands.', set: {pres: 'prog', pl: ['sc'], sc2: true, ex: ['csf']}, a: 'MS', why: 'Progression for at least 12 months. In a progressive course, 2 or more cord lesions satisfy dissemination in space, and positive CSF completes it.'},
    {t: 'Headache scan', s: 'A 29-year-old had an MRI for headache. It shows ovoid periventricular, juxtacortical and infratentorial lesions. She has no other symptoms. A repeat MRI 6 months later shows a new lesion.', set: {pres: 'none', pl: ['pv', 'jc', 'it'], ex: ['dit'], flags: ['vasc']}, a: 'MS', why: 'Incidental MRI (RIS) with 2 or more locations plus a new lesion meets the 2024 criteria. Her headache disorder is a reason for extra care: look for cord lesions, CSF or CVS to be sure.'},
    {t: 'Older and vascular', s: 'A 62-year-old with hypertension and diabetes has vague dizziness. MRI shows many small white spots in the deep white matter, none touching the ventricles or cortex.', set: {pres: 'nonspec', pl: [], ex: [], flags: ['age', 'vasc']}, a: 'Not MS', why: 'Deep white matter spots do not count for any location. In an older person with vascular risk, small vessel disease is far more likely.'},
  ],

  /* ---------- mimics ---------- */
  redflags: [
    {g: 'History', items: ['Onset over seconds to minutes (stroke) or steadily over months (tumour, metabolic)', 'Fever, weight loss or other systemic illness', 'Encephalopathy or seizures at onset in an adult', 'Severe bilateral optic neuritis with poor recovery', 'Intractable hiccups, nausea or vomiting (area postrema)', 'Hearing loss, rash, arthritis, mouth or genital ulcers, dry eyes and mouth', 'Strong family history of a similar illness']},
    {g: 'MRI', items: ['Lesions that keep enhancing for more than 3 months', 'A cord lesion over 3 or more vertebral segments', 'Leptomeningeal or pachymeningeal enhancement', 'Large, symmetric, confluent white matter disease', 'Central callosal "snowball" lesions', 'Lesions only in deep white matter, sparing the ventricles, cortex and posterior fossa', 'No central vein sign in most lesions']},
    {g: 'Tests', items: ['No oligoclonal bands in a "progressive" patient', 'CSF white cells over 50 per µL, or neutrophils', 'Positive AQP4-IgG or MOG-IgG', 'Low B12 or copper, abnormal ACE, ANA or ANCA']},
  ],
  mimics: [
    {n: 'NMOSD (AQP4 antibody)', k: 'Inflammatory', h: 'Severe, often bilateral optic neuritis; complete transverse myelitis; area postrema syndrome (hiccups, vomiting). Attacks are severe and recovery is poor.', m: 'Cord lesion over 3 or more segments in the central cord; lesions around the third and fourth ventricles and area postrema; long optic nerve lesion reaching the chiasm. Brain often looks normal.', t: 'AQP4-IgG (cell-based assay). Oligoclonal bands usually absent.', vs: 'MS cord lesions are short (one segment or less) and peripheral; MS brain lesions are periventricular with a central vein.'},
    {n: 'MOGAD (MOG antibody)', k: 'Inflammatory', h: 'Children and young adults; ADEM, bilateral optic neuritis with a swollen disc, myelitis that can affect the conus.', m: 'Long anterior optic nerve lesion with sheath enhancement; fluffy, poorly marginated brain lesions that often disappear; cord lesions in the grey matter (H sign).', t: 'MOG-IgG (cell-based assay). Test children under 12 with demyelination.', vs: 'MS lesions persist and leave scars; MOGAD lesions often resolve completely.'},
    {n: 'ADEM', k: 'Inflammatory', h: 'Usually a child after an infection or vaccination. Encephalopathy (drowsy or confused) with many deficits at once. Usually one episode.', m: 'Large, fluffy, roughly symmetric lesions in white and deep grey matter, all at the same stage.', t: 'Often MOG-IgG positive. Oligoclonal bands usually absent.', vs: 'The 2024 criteria should not be applied at a first presentation of ADEM.'},
    {n: 'Small vessel disease', k: 'Vascular', h: 'Older age, hypertension, diabetes, smoking. Gradual or no symptoms.', m: 'Punctate and confluent deep white matter spots; spares U-fibres and the undersurface of the corpus callosum; central pons; lacunes and microbleeds. Spinal cord is normal.', t: 'Vascular risk work-up. CSF normal.', vs: 'No central vein sign, no cord lesions, no periventricular ovoid lesions pointing away from the ventricles.'},
    {n: 'Migraine white spots', k: 'Vascular', h: 'Long history of migraine, often with aura. Normal neurological exam.', m: 'A few small dots in the frontal subcortical white matter. No infratentorial, callosal or cord lesions.', t: 'None needed if typical. CSF normal.', vs: 'One of the commonest reasons for MS misdiagnosis. The 2024 criteria ask for extra evidence in people with headache disorders.'},
    {n: 'CADASIL', k: 'Genetic', h: 'Migraine with aura, strokes and mood change in mid-life, with family history.', m: 'White matter disease in the anterior temporal poles and external capsules.', t: 'NOTCH3 genetic testing.', vs: 'Anterior temporal pole involvement is very unusual in MS.'},
    {n: 'Neurosarcoidosis', k: 'Inflammatory', h: 'Cranial nerve palsies (often facial), lung or skin disease, uveitis.', m: 'Leptomeningeal and pachymeningeal enhancement; cord lesion with dorsal subpial enhancement ("trident" sign on axial images); enhancement that persists for months.', t: 'Chest CT, serum ACE, biopsy where possible. CSF can be inflammatory.', vs: 'MS enhancement fades within about 3 months and does not involve the meninges.'},
    {n: 'Susac syndrome', k: 'Inflammatory', h: 'Triad: encephalopathy, hearing loss and visual loss from retinal artery branch occlusions.', m: 'Small "snowball" lesions in the centre of the corpus callosum; leptomeningeal enhancement.', t: 'Fluorescein angiography of the retina; audiogram.', vs: 'MS callosal lesions sit on the underside, touching the ventricle, not in the middle of the callosum.'},
    {n: 'Vitamin B12 or copper deficiency', k: 'Metabolic', h: 'Gradual numbness and unsteadiness with loss of joint position sense; anaemia; vegetarian diet, gastric surgery, nitrous oxide use (B12) or zinc excess (copper).', m: 'Symmetric T2 signal in the dorsal columns over many segments ("inverted V" on axial images). Brain usually normal.', t: 'Serum B12, methylmalonic acid, homocysteine, copper.', vs: 'MS cord lesions are short, patchy and asymmetric.'},
    {n: 'Spinal cord infarction', k: 'Vascular', h: 'Sudden onset over minutes to hours, often with back pain. Pain and temperature lost but position sense spared (anterior spinal artery).', m: 'Anterior cord signal, "owl eyes" or "snake eyes" on axial images; restricted diffusion. MRI can be normal in the first hours.', t: 'Diffusion MRI; look for aortic disease. CSF bland.', vs: 'MS myelitis builds over days, not minutes.'},
    {n: 'CNS lymphoma', k: 'Neoplastic', h: 'Older or immunosuppressed; subacute progressive deficits; weight loss; brief response to steroids, then relapse.', m: 'Periventricular masses with solid enhancement that persists; restricted diffusion.', t: 'Avoid steroids before biopsy if possible. CSF cytology and flow cytometry.', vs: 'MS lesions do not keep growing and enhancing month after month.'},
    {n: 'Functional neurological disorder', k: 'Other', h: 'Symptoms that vary with attention; positive signs such as Hoover sign. Can coexist with real MS.', m: 'Normal, or incidental spots that do not fit the symptoms.', t: 'Positive clinical signs, not exclusion alone.', vs: 'Incidental white spots plus functional symptoms is a classic route to misdiagnosis.'},
  ],
  spot: [
    {s: 'A 24-year-old has hiccups and vomiting for 10 days, then severe bilateral visual loss. MRI shows a cervical cord lesion from C2 to C7.', opts: ['MS', 'NMOSD', 'MOGAD', 'Small vessel disease'], a: 'NMOSD', why: 'Area postrema syndrome, severe bilateral optic neuritis and a cord lesion over 3 or more segments are the classic NMOSD triad. Test AQP4-IgG.'},
    {s: 'A 58-year-old smoker with hypertension has many small deep white matter spots, sparing the corpus callosum. Spinal MRI is normal.', opts: ['MS', 'Small vessel disease', 'Susac syndrome', 'CADASIL'], a: 'Small vessel disease', why: 'Older age, vascular risk, deep spots that spare the callosum and a normal cord point to small vessel disease.'},
    {s: 'An 8-year-old is drowsy and unsteady a week after a viral illness. MRI shows large fluffy bilateral lesions in white matter and thalami.', opts: ['MS', 'ADEM', 'Neurosarcoidosis', 'CNS lymphoma'], a: 'ADEM', why: 'Encephalopathy with multifocal symmetric lesions after infection in a child is ADEM. Check MOG-IgG; do not apply the McDonald criteria at this first episode.'},
    {s: 'A 40-year-old has a facial palsy, then leg weakness. The cord lesion enhances along its dorsal surface and is still enhancing 5 months later. Chest CT shows hilar nodes.', opts: ['MS', 'Neurosarcoidosis', 'B12 deficiency', 'Spinal cord infarction'], a: 'Neurosarcoidosis', why: 'Cranial neuropathy, persistent dorsal subpial cord enhancement and hilar nodes suggest sarcoidosis.'},
    {s: 'A 30-year-old woman has confusion, hearing loss in both ears and patchy visual loss. MRI shows small round lesions in the middle of the corpus callosum.', opts: ['MS', 'Susac syndrome', 'ADEM', 'Migraine white spots'], a: 'Susac syndrome', why: 'Encephalopathy, hearing loss and branch retinal artery occlusions with central callosal lesions make up Susac syndrome.'},
    {s: 'A 52-year-old vegan has a year of numb feet and falls in the dark. MRI shows symmetric dorsal column signal from C2 to T4.', opts: ['MS', 'B12 deficiency', 'NMOSD', 'Spinal cord infarction'], a: 'B12 deficiency', why: 'Slowly progressive posterior column loss with long symmetric dorsal column signal is subacute combined degeneration. Check B12 and copper.'},
    {s: 'A 26-year-old has optic neuritis with a swollen disc in both eyes. Orbital MRI shows long anterior optic nerve lesions with sheath enhancement.', opts: ['MS', 'MOGAD', 'Small vessel disease', 'Functional disorder'], a: 'MOGAD', why: 'Bilateral anterior optic neuritis with disc swelling and perineural enhancement is typical of MOGAD. Test MOG-IgG.'},
  ],


  /* ---------- spinal cord and optic nerve (figures CC BY 4.0, Frontiers in Neurology 2022) ---------- */
  cordfigs: [
    {img: 'img/ms_cord_inflam.jpg', t: 'Myelitis: MS vs NMOSD vs MOGAD vs sarcoid vs paraneoplastic', txt: 'MS (A): a short cervical lesion, under two segments, sitting in the dorsal columns, with a ring of enhancement on the axial view and an older lesion below it. NMOSD (B): a long, central thoracic lesion with lens-shaped ring enhancement. MOGAD (C): a long lesion that is a thin line on the sagittal view because only grey matter is hit (the H sign on axial). Sarcoid (D): long lesion with dorsal subpial enhancement making a "trident" on axial. Paraneoplastic (E): symmetric lateral tracts. Asterisks mark each vertebral segment the lesion spans.', src: 'Cacciaguerra et al., Front Neurol 2022, Fig. 1 (CC BY 4.0)'},
    {img: 'img/ms_cord_mimic.jpg', t: 'Long cord lesions that are not inflammation', txt: 'Spinal cord infarct (A): grey matter, anterior linear enhancement, sudden onset. Copper deficiency (B): dorsal columns on both sides ("rabbit ears"), no enhancement, like B12 deficiency. Spondylosis (C): signal just below the tightest point of compression, with a flat "pancake" of enhancement. Dural AV fistula (D): swollen central signal, flow voids on the cord surface and a "missing piece" in the enhancement. Glioma (E): swelling and solid enhancement.', src: 'Cacciaguerra et al., Front Neurol 2022, Fig. 2 (CC BY 4.0)'},
    {img: 'img/ms_optic.jpg', t: 'Optic neuritis: MOGAD vs NMOSD vs MS', txt: 'MOGAD (A, B): long optic nerve lesions, often both eyes, in the front of the nerve, with the nerve sheath enhancing too (perineural enhancement). NMOSD (C): the back of the nerves and the chiasm. MS (D): one eye, a short enhancing segment in the orbit.', src: 'Sechi et al., Front Neurol 2022, Fig. 2 (CC BY 4.0)'},
    {img: 'img/ms_cord_evol.jpg', t: 'What cord lesions look like months later', txt: 'MOGAD (A): the long lesion disappears completely. NMOSD (B): it shrinks but leaves a trace. MS (C): a residual scar with local atrophy, and a new lesion has appeared elsewhere (green arrowhead).', src: 'Sechi et al., Front Neurol 2022, Fig. 6 (CC BY 4.0)'},
    {img: 'img/ms_brain_evol.jpg', t: 'Brain lesions over time', txt: 'MOGAD (A, B): large fluffy lesions in the cerebellar peduncles, thalamus and corticospinal tracts that vanish at follow-up. NMOSD (C, D): lesions around the fourth ventricle and corpus callosum shrink. MS (E, F): lesions shrink but stay visible.', src: 'Sechi et al., Front Neurol 2022, Fig. 5 (CC BY 4.0)'},
    {img: 'img/ms_oct.jpg', t: 'OCT after optic neuritis', txt: 'A MOGAD patient with left optic neuritis. During the attack (left) the left RNFL is swollen (215 µm vs 97 µm) while the ganglion cell layer is still normal. One year later (right) the left RNFL and ganglion cell layer have thinned (70 µm vs 100 µm), even though vision recovered to 20/20. This kind of inter-eye difference is what the 2024 criteria use as optic nerve evidence.', src: 'Sechi et al., Front Neurol 2022, Fig. 7 (CC BY 4.0)'},
  ],
  cordtable: {
    head: ['', 'MS', 'AQP4 NMOSD', 'MOGAD'],
    rows: [
      ['Cord lesion length', 'Short (under 3 segments), often several', 'Long (3 or more segments)', 'Long and short; often a thin sagittal line'],
      ['Where in the cross-section', 'Peripheral, wedge-shaped in dorsal or lateral columns', 'Central, grey and white matter; bright spotty foci', 'Central grey matter (H sign); conus often involved'],
      ['Enhancement', 'Homogeneous or ring', 'Patchy or lens-shaped ring', 'Often absent or faint'],
      ['Months later', 'Shrinks but rarely resolves; focal atrophy', 'Can fragment into short lesions; may shrink', 'Often resolves completely'],
      ['Optic nerve', 'One eye, short segment in the orbit', 'Back of the nerve and chiasm; can be both eyes', 'Long, front of the nerve, often both eyes, sheath enhances; disc swelling common'],
      ['Visual recovery', 'Usually good', 'Often incomplete', 'Usually good despite severe attacks'],
      ['Brain', 'Periventricular, juxtacortical, infratentorial ovoid lesions with a central vein', 'Often normal, or around the third and fourth ventricles and area postrema', 'Fluffy lesions in cerebellar peduncles, pons, thalamus; may be normal'],
    ],
  },
  cordquiz: [
    {s: 'Sagittal T2 shows a lesion from T2 to T7 in the centre of the cord with bright spotty foci.', opts: ['MS', 'AQP4 NMOSD', 'MOGAD', 'Spondylosis'], a: 'AQP4 NMOSD', why: 'Long (3 or more segments), central, with bright spotty lesions: classic AQP4 NMOSD.'},
    {s: 'Axial T2 shows a small wedge of signal in the right lateral column at C3, less than one segment long.', opts: ['MS', 'AQP4 NMOSD', 'Spinal cord infarct', 'Copper deficiency'], a: 'MS', why: 'Short, peripheral, wedge-shaped white matter lesions are typical of MS.'},
    {s: 'A teenager has a long cord lesion limited to grey matter (H sign) reaching the conus. It is gone on the 6-month scan.', opts: ['MS', 'MOGAD', 'Glioma', 'Sarcoidosis'], a: 'MOGAD', why: 'H sign, conus involvement and complete resolution point to MOGAD.'},
    {s: 'Both optic nerves enhance along most of their length, including the sheath, and both discs are swollen.', opts: ['MS', 'AQP4 NMOSD', 'MOGAD', 'Migraine'], a: 'MOGAD', why: 'Bilateral, long, anterior optic neuritis with perineural enhancement and disc swelling suggests MOGAD.'},
    {s: 'Optic neuritis involving the chiasm with severe, poorly recovering vision.', opts: ['MS', 'AQP4 NMOSD', 'MOGAD', 'Small vessel disease'], a: 'AQP4 NMOSD', why: 'Posterior optic nerve and chiasm involvement with poor recovery is typical of AQP4 NMOSD.'},
    {s: 'A long dorsal column signal on both sides with no enhancement in a patient who uses nitrous oxide.', opts: ['MS', 'B12 or copper deficiency', 'NMOSD', 'Dural AV fistula'], a: 'B12 or copper deficiency', why: 'Symmetric dorsal column signal ("inverted V" or "rabbit ears") without enhancement is metabolic myelopathy.'},
  ],

  /* ---------- learn ---------- */
  learn: [
    {t: 'What MS is', b: ['An immune-mediated disease of the brain, spinal cord and optic nerves: patches of inflammation strip myelin and damage axons.', 'Usually starts between 20 and 40, more often in women.', 'The diagnosis rests on showing damage in different places (dissemination in space) and, usually, at different times (dissemination in time), with no better explanation.']},
    {t: 'Typical first attacks', b: ['Optic neuritis: painful loss of vision in one eye over days, worse colour vision, a relative afferent pupillary defect.', 'Partial myelitis: numbness or tingling rising from the feet, Lhermitte sign (electric shock down the spine on bending the neck).', 'Brainstem: double vision from internuclear ophthalmoplegia, facial numbness, vertigo.', 'Symptoms build over days and recover over weeks. Heat can bring old symptoms back for a while (Uhthoff phenomenon).']},
    {t: 'What MS lesions look like on MRI', b: ['Ovoid, at least 3 mm, bright on T2 and FLAIR.', 'Periventricular lesions point away from the ventricles (Dawson fingers) and sit on the underside of the corpus callosum.', 'Juxtacortical lesions reach the U-fibres; infratentorial lesions favour the pons surface and cerebellar peduncles.', 'Cord lesions are short (under one segment), peripheral and often dorsal or lateral.', 'Active lesions enhance with gadolinium for a few weeks. Old destructive lesions are dark on T1 ("black holes").']},
    {t: 'The two new MRI markers', b: ['Central vein sign: a thin dark line or dot through the middle of a lesion on susceptibility MRI, because MS lesions form around small veins. Positive with Select 6.', 'Paramagnetic rim lesion: a dark rim of iron-laden microglia around a chronic active lesion. One is enough; very specific for MS but not always present.', 'Both help most where white spots have many possible causes: older people, migraine, vascular risk.']},
    {t: 'CSF and the eye', b: ['Oligoclonal bands present in CSF but not serum show antibodies made inside the CNS.', 'The kappa free light chain index measures the same thing and is now interchangeable with bands.', 'OCT measures retinal layers: thinning in one eye after optic neuritis. VEPs show slowed conduction (a delayed P100).']},
    {t: 'Courses of MS', b: ['Relapsing-remitting: attacks with recovery between them.', 'Secondary progressive: steady worsening after a relapsing phase.', 'Primary progressive: worsening from onset, often a spastic paraparesis.', 'The 2024 criteria use one framework for all of these, from children to older adults.']},
  ],

  sources: [
    {r: 'Montalban X, et al. Diagnosis of multiple sclerosis: 2024 revisions of the McDonald criteria. Lancet Neurol 2025;24:850–865 (correction: Lancet Neurol 2025;24:e13).', u: 'https://doi.org/10.1016/S1474-4422%2825%2900270-4', note: 'read through open summaries; the paper itself is paywalled'},
    {r: 'Saidha S, et al. The use of OCT and VEPs in the 2024 McDonald criteria. Lancet Neurol 2025;24:880–892.', u: 'https://doi.org/10.1016/S1474-4422%2825%2900275-3', note: 'abstract only'},
    {r: 'Evolving the diagnosis of MS in light of the 2024 McDonald criteria. Biomedicines 2025;13:2590 (open access).', u: 'https://doi.org/10.3390/biomedicines13112590'},
    {r: 'Cleveland Clinic Mellen Center. Diagnosing MS using the 2024 McDonald criteria.', u: 'https://my.clevelandclinic.org/departments/neurological/depts/multiple-sclerosis/ms-approaches/diagnosing-ms-using-the-2024-mcdonald-criteria'},
    {r: 'Solomon AJ, et al. Differential diagnosis of suspected multiple sclerosis: an updated consensus approach. Lancet Neurol 2023;22:750–768.', u: 'https://doi.org/10.1016/S1474-4422%2823%2900148-5', note: 'abstract only'},
    {r: 'Wingerchuk DM, et al. International consensus diagnostic criteria for NMOSD. Neurology 2015;85:177–189.', u: 'https://doi.org/10.1212/WNL.0000000000001729'},
    {r: 'Banwell B, et al. Diagnosis of MOGAD: International MOGAD Panel proposed criteria. Lancet Neurol 2023;22:268–282.', u: 'https://doi.org/10.1016/S1474-4422%2822%2900431-8', note: 'abstract only'},
    {r: 'Cacciaguerra L, et al. Neuroimaging features in inflammatory myelopathies: a review. Front Neurol 2022;13:993645 (CC BY 4.0; figures used).', u: 'https://doi.org/10.3389/fneur.2022.993645'},
    {r: 'Sechi E, et al. MOGAD: a review of clinical and MRI features, diagnosis, and management. Front Neurol 2022;13:885218 (CC BY 4.0; figures used).', u: 'https://doi.org/10.3389/fneur.2022.885218'},
    {r: 'Zara P, et al. Non-demyelinating disorders mimicking and misdiagnosed as NMOSD. Eur J Neurol 2023 (open access).', u: 'https://doi.org/10.1111/ene.15983'},
    {r: 'MRI: Lesjak Ž, et al. A novel public MR image dataset of multiple sclerosis patients with lesion segmentations based on multi-rater consensus. Neuroinformatics 2018;16:51–63. CC BY.', u: 'https://doi.org/10.1007/s12021-017-9348-7'},
    {r: 'Paired scans: Lesjak Ž, et al. Validation of white-matter lesion change detection methods on a novel publicly available MRI image database. Neuroinformatics 2016;14:403–420. CC BY.', u: 'https://doi.org/10.1007/s12021-016-9301-1'},
    {r: 'MNI-registered copies of that dataset: open_ms_data (J. Muschelli), GitHub.', u: 'https://github.com/muschellij2/open_ms_data'},
  ],
};
