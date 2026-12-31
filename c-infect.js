/* Course: infections of the nervous system. Facts were checked at the sources listed in work/infect/SOURCES.md. */
(window.COURSES = window.COURSES || {}).infect = {n: 'Infections of the nervous system', short: 'Infections', lead: 'Seven lectures: how germs reach the brain, how to recognise meningitis and encephalitis, how to read the CSF, and what to give in the first hour.',
note: 'Treatment follows NICE NG240 (2024), the German meningitis guideline (2023), the WHO meningitis guideline (2025) and the European encephalitis guideline (2026). Doses are usual adult doses. Drug choice depends on local resistance, so check your hospital guide before you act.',
units: [
{n: 'Understand', d: 'Roads into the brain, and who gets what.', l: [
 {t: 'How germs reach the brain', m: 11, g: ['Name an infection by the place it sits in', 'Describe the roads a germ can take', 'Predict the likely germ from age, immunity and exposure'],
  s: [
   {h: 'Name the place first', v: {f: 'os-men', cap: 'The layers around the brain. Each layer can be infected, and each infection has its own name.'}, p: `The brain is wrapped in the dura, the arachnoid and the pia. An infection is named after the layer or tissue it is in.

| Name | Where | Main sign |
| Meningitis | Pia, arachnoid and CSF | Headache, stiff neck |
| Encephalitis | Brain tissue | Changed behaviour, seizures |
| Abscess | A walled ball of pus | Focal weakness, headache |
| [[Subdural empyema::fig:in-empyema~Diffusion MRI: a bright strip of pus over the left hemisphere.]] | Pus under the dura | Fever, seizures, fast decline |
| [[Epidural abscess::fig:in-sea~Pus behind the thoracic cord, T5 to T10 (arrows).]] | Pus outside the dura, often spinal | Back pain, then weak legs |

Two can occur together: **meningoencephalitis** is a stiff neck plus a changed person.`, q: {q: 'A man has fever, talks nonsense and has a seizure. His neck is soft. Which part is infected?', o: ['Brain tissue', 'The pia only', 'The epidural space', 'The skull bone'], a: 'Brain tissue', w: 'Changed speech or behaviour and seizures come from the brain itself: encephalitis.'}},
   {h: 'Three roads in', v: {f: 'in-mastoid', cap: 'CT of the skull: the left mastoid air cells (arrow) are filled. This adult had bacterial meningitis.'}, p: `1. **By blood.** The germ sits in the nose or lung, enters the blood and crosses into the CSF. This is the usual road of meningococcus and pneumococcus.
2. **From next door.** An infected [[mastoid::fig:in-otogenic~An abscess in the right temporal lobe, above an infected ear.]], sinus or tooth spreads through bone and veins. A skull fracture or an operation opens the same road.
3. **Along nerves.** Herpes simplex and rabies travel inside nerve fibres.

The **blood-brain barrier** keeps most germs out. It also keeps antibodies and white cells out, so a few bacteria that get in can multiply fast.

! In every patient look into the ears, tap the sinuses, look at the teeth, and ask about head injury and clear fluid from the nose.`},
   {h: 'The road through the heart and lungs', v: {f: 'in-pavm', cap: 'CT of the chest: an abnormal link between artery and vein in the left lung (arrow). This person also had two brain abscesses.'}, p: `The lung filters germs from the blood. If blood can bypass the lung, germs reach the brain directly.

This happens with a **right-to-left shunt**: a cyanotic heart defect, or an abnormal vessel in the lung as shown here. **Endocarditis** also throws infected clots into the brain.

So a [[brain abscess::lab.html#infect/ring/abs]] without an ear, sinus or tooth cause needs a look at the heart and lungs.`},
   {h: 'Age points to the germ', v: {f: 'in-gram-pneumo', cap: 'Gram stain of pneumococcus: purple cocci in pairs and short chains.'}, p: `| Age | Think first of |
| Newborn | Group B streptococcus, E. coli, Listeria |
| Child, young adult | [[Meningococcus::fig:in-gram-mening~Pink pairs: Gram-negative diplococci.]], pneumococcus |
| Adult | Pneumococcus, then meningococcus |
| Over 60 | Pneumococcus, **Listeria** |

Haemophilus influenzae type b was a leading cause in small children. It is now rare where children are vaccinated.

In a study of 29 adults in five **Jeddah** hospitals, pneumococcus caused 38% and meningococcus 34%. About one third of the patients died.`, q: {q: 'Which age group needs an extra drug because of Listeria?', o: ['Adults over 60', 'Healthy teenagers', 'Adults of 30', 'Children of 8'], a: 'Adults over 60', w: 'Also newborns, pregnant women and people with weak immunity. Ceftriaxone does not cover Listeria.'}},
   {h: 'Which defence is missing?', v: {f: 'in-crypto-mri', cap: 'T2 MRI in advanced HIV: bright spots in the basal ganglia are pockets of Cryptococcus.'}, p: `| Weak point | Typical germs |
| No spleen, sickle cell disease | Pneumococcus, meningococcus, Hib |
| Few T cells (HIV, transplant, steroids) | [[Cryptococcus::fig:in-indiaink~Cryptococcus in India ink: clear haloes are capsules.]], [[Toxoplasma::lab.html#infect/ring/tox]], TB, Listeria, [[JC virus::lab.html#infect/pics/pml]] |
| Complement defect | Meningococcus, again and again |
| Shunt or drain in the brain | Skin staphylococci |

**HIV test**: NICE asks for one in everyone with bacterial meningitis. Do the same for encephalitis and brain abscess.`},
   {h: 'Ask about exposure', v: {f: 'in-brucella', cap: 'MRI after contrast: a Brucella abscess in the right temporal lobe.'}, p: `Five questions that change the list in Saudi Arabia:

- **Hajj or Umrah**, or a guest who has just returned: meningococcus.
- **Raw milk, camels, goats, sheep**: Brucella.
- **Long cough, or a relative with TB**: tuberculosis.
- **Travel**: malaria, which looks like encephalitis, and local viruses.
- **Antibiotics in the last week**: they hide bacteria in the CSF.

Vaccines matter too: ask about pneumococcus, meningococcus and Hib.`}],
  k: ['Stiff neck: meninges. Changed person: brain. Focal sign with headache: think of pus.', 'Roads: blood, neighbours (ear, sinus, tooth), nerves.', 'Listeria: the very young, the old, the pregnant, the immunosuppressed.', 'Ask about pilgrimage, raw milk, TB contact, travel and recent antibiotics.'],
  x: [{q: 'A boy with sickle cell disease has fever and a stiff neck. His missing defence makes one germ very likely. Which?', o: ['Pneumococcus', 'Cryptococcus', 'Toxoplasma', 'JC virus'], a: 'Pneumococcus', w: 'The spleen clears germs with a capsule. In sickle cell disease it stops working early.'}, {q: 'A woman with a brain abscess has healthy ears, sinuses and teeth. She has frequent nosebleeds and low oxygen. Where do you look?', o: ['The lungs, for an abnormal vessel', 'The kidneys, for a small stone', 'The thyroid, for a nodule', 'The colon, for a polyp'], a: 'The lungs, for an abnormal vessel', w: 'Nosebleeds, low oxygen and an abscess suggest hereditary telangiectasia with a shunt in the lung.'}, {q: 'A transplant patient on steroids has a headache for two weeks and a soft neck. Which statement is right?', o: ['Fungal meningitis is possible', 'A soft neck excludes meningitis', 'Only bacteria matter in him', 'Fever must be present'], a: 'Fungal meningitis is possible', w: 'With weak immunity there is little inflammation, so the signs are mild.'}],
  r: [['Klein et al. German guidelines on acute bacterial meningitis in adults. Neurol Res Pract 2023', 'https://doi.org/10.1186/s42466-023-00264-6'], ['Alshami et al. Bacterial meningitis in five Jeddah hospitals. Cureus 2026', 'https://doi.org/10.7759/cureus.115108'], ['NICE NG240. Meningitis (bacterial) and meningococcal disease. 2024', 'https://www.nice.org.uk/guidance/ng240']]},
]},
{n: 'Diagnose', d: 'At the bedside and in the tube.', l: [
 {t: 'Meningitis at the bedside', m: 10, g: ['Recognise meningitis even when signs are missing', 'Know what neck signs can and cannot tell you', 'Separate meningitis from encephalitis'],
  s: [
   {h: 'Four main signs', v: {f: 'in-neck', cap: 'A photograph from about 1912: neck stiffness in epidemic meningitis. The head is bent back and the skin of the neck is folded.'}, p: `In adults with bacterial meningitis:

| Sign | How often |
| Headache | 83 to 87% |
| Stiff neck | 75 to 83% |
| Fever | 77% |
| Reduced consciousness | 69% |

Only about **half** have three of the four. So do not wait for the full picture.

Vomiting, dislike of light, confusion and seizures are also common. The illness usually builds over **hours to a day or two**. [[Weeks::lab.html#infect/csf/t1]] suggest TB, a fungus or Brucella.`, q: {q: 'A man has fever and confusion since the morning. His neck is soft and he has no headache. Is bacterial meningitis possible?', o: ['Yes, two signs are enough to act', 'No, headache is always present', 'No, a soft neck excludes it', 'Only if he has a rash'], a: 'Yes, two signs are enough to act', w: 'About half of patients lack at least two of the four signs.'}},
   {h: 'Testing the neck', v: {f: 'in-crypto-enh', cap: 'MRI after contrast: white lines in the grooves are inflamed meninges (arrows). Pulling on them hurts.'}, p: `- **Neck stiffness**: bend the head gently forward with the patient relaxed. Resistance to bending, but not to turning, fits meningitis.
- **Kernig**: hip bent to 90 degrees; straightening the knee hurts and is resisted.
- **Brudzinski**: bending the neck makes the hips and knees bend.

Kernig and Brudzinski are **specific but not sensitive**. When present they help. When absent they exclude **nothing**.

! Never bend the neck after an injury before the cervical spine is cleared.`},
   {h: 'Undress the patient', v: {f: 'in-rash', cap: 'Meningococcal purpura on the legs, first day in hospital.'}, p: `Meningococcus can cause meningitis, sepsis, or both. **Sepsis kills faster.**

The rash may begin as pink spots, then becomes **petechiae** and purple patches that do not fade under a glass. It can spread while you watch.

On **brown or black skin** it is harder to see. Look at the palms, soles, belly and inside the eyelids.

Early signs before the rash: pain in the legs, cold hands and feet, odd skin colour.`, q: {q: 'A student has fever, leg pain and cold hands. You find three purple spots that do not fade. Her neck is soft. What is right?', o: ['Treat as meningococcal sepsis now', 'Wait until her neck is stiff', 'Give an antihistamine and review', 'Do a lumbar puncture first'], a: 'Treat as meningococcal sepsis now', w: 'Sepsis can come without meningitis. The antibiotic is given within minutes.'}},
   {h: 'Meningitis or encephalitis?', v: {f: 'in-hsv', cap: 'FLAIR MRI: herpes simplex in the right temporal lobe (A) and insula (B).'}, p: `| | Meningitis | Encephalitis |
| Complaint | Head and neck hurt | The person is different |
| Mind | Clear or sleepy | Confused, wrong words, odd acts |
| Seizures | Some | Common |
| First drug | [[Ceftriaxone::lab.html#infect/cases/c1]] | [[Aciclovir::lab.html#infect/cases/c2]] |

If you cannot tell them apart, **give both** and sort it out after the puncture and the MRI.

Other things that look similar: subarachnoid haemorrhage (sudden), malaria, heat stroke, drugs, low glucose. **Check the glucose** in every confused patient.`},
   {h: 'When it does not look like meningitis', v: {f: 'in-listeria', cap: 'Listeria in the brainstem of a patient on chemotherapy: small rings in the pons and midbrain (arrows).'}, p: `- **Babies**: poor feeding, weak cry, floppy or irritable, a bulging fontanelle. Fever and a stiff neck may be missing.
- **Older people**: confusion with a fever, called "a urine infection".
- **Weak immunity**: little fever, few signs, slow course.
- **After antibiotics**: a milder, longer illness.
- **Alcohol, diabetes**: signs blamed on the other disease.

[[Listeria::lab.html#infect/csf/l1]] adds a special picture: fever, then **cranial nerve palsies and unsteadiness**, because it likes the brainstem.`, tool: {n: 'Try it: whole cases', d: 'Eight patients from door to treatment. Ask, examine, then decide.', h: 'lab.html#infect/cases'}}],
  k: ['Two of the four signs are enough to act.', 'Absent Kernig and Brudzinski signs exclude nothing.', 'Purple spots that do not fade: antibiotic within minutes.', 'A changed person needs aciclovir as well.', 'Old, very young and immunosuppressed patients hide their signs.'],
  x: [{q: 'A woman of 70 has a fever and new confusion. Her urine shows white cells. Neck movement is hard to judge. What is safest?', o: ['Treat and test for meningitis as well', 'Treat the urine and see her in two days', 'Ask for a dementia assessment first', 'Wait for the urine culture result'], a: 'Treat and test for meningitis as well', w: 'White cells in the urine are common at her age and prove little. Fever plus confusion must be explained.'}, {q: 'Kernig and Brudzinski signs are absent in a man with fever and headache. This means', o: ['Meningitis is still possible', 'Meningitis is excluded', 'He has encephalitis', 'He has migraine'], a: 'Meningitis is still possible', w: 'Both signs miss many patients.'}, {q: 'Fever for three days, then a facial palsy, double vision and unsteady walking in a man on steroids. Which germ comes to mind?', o: ['Listeria', 'Enterovirus', 'Meningococcus', 'JC virus'], a: 'Listeria', w: 'Brainstem signs with fever in an immunosuppressed person. Add ampicillin or amoxicillin.'}],
  r: [['NICE NG240. Recognition and symptom tables. 2024', 'https://www.nice.org.uk/guidance/ng240'], ['Klein et al. German guidelines on acute bacterial meningitis in adults. Neurol Res Pract 2023', 'https://doi.org/10.1186/s42466-023-00264-6'], ['Ala et al. Accuracy of neck stiffness, Kernig, Brudzinski and jolt signs. Emergency 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5827054/']]},
 {t: 'Lumbar puncture and reading the CSF', m: 13, g: ['Decide who needs a scan before the needle', 'Read a CSF report in a fixed order', 'Correct a bloody tap and know the traps'],
  s: [
   {h: 'Who needs a scan first?', v: {f: 'in-hsv-ct', cap: 'CT: swelling of the right side pushes the midline by 11.2 mm. With a brain like this, no needle.'}, p: `Most patients with suspected meningitis need **no scan** before the puncture. Scan first if there is:

- a new **focal sign**, or a seizure
- abnormal **pupils**, or swollen discs
- **GCS 9 or less**, or falling fast
- a reason for a mass: HIV, transplant, known tumour, abscess risk

Taking CSF below a mass can let the brain move down (herniation).

Do **not** puncture through infected skin, in shock, with spreading purpura, during a seizure, or with a serious bleeding risk. Treat these first.

! If a scan is needed: bloods, **antibiotics**, then the scan. The antibiotic never waits for the CT or for the needle.`, q: {q: 'Fever, stiff neck, and a new weak arm. What is the order?', o: ['Bloods, antibiotics, CT, then puncture if safe', 'CT, puncture, then bloods and antibiotics', 'Puncture, antibiotics, then CT if worse', 'CT, then antibiotics if the CT is normal'], a: 'Bloods, antibiotics, CT, then puncture if safe', w: 'The focal sign means a scan before the needle. The drugs go in before the scan.'}},
   {h: 'Doing it', v: {f: 'in-lp', cap: 'A lumbar puncture: the needle is in the midline of the lower back and CSF drips into a small tube.'}, p: `The cord ends at about L1 to L2. The needle goes in at [[L3/4 or L4/5::fig:os-csf~The needle samples the space below the end of the cord.]].

1. Take **blood glucose** just before. Without it the CSF glucose cannot be read.
2. Lay the patient on the side and measure the **opening pressure**. Do not skip it.
3. Fill numbered tubes: cells, protein and glucose, Gram stain and culture, PCR. Keep one in reserve.
4. For TB, send **at least 6 mL** to the TB laboratory.

Headache on standing is the common side effect. New weakness of the legs or severe back pain afterwards needs an urgent MRI.`},
   {h: 'Read it in the same order each time', v: {f: 'in-csf-normal', cap: 'Normal CSF looks like water. Clear fluid can still contain hundreds of cells.'}, p: `| Step | Normal in adults |
| 1. Pressure | 12 to 20 cm |
| 2. Look | Clear, colourless |
| 3. White cells | Under 5 per µL, no neutrophils |
| 4. Protein | Under 0.4 g/L |
| 5. Glucose | Over 0.66 of blood glucose |
| 6. Stain and PCR | Negative |

Laboratories differ a little. Protein rises with **age**: over 50, a value around 0.6 g/L is often normal. Newborns have more cells and protein.

**Lactate** over 3.5 mmol/L supports bacteria or TB.`},
   {h: 'The patterns', v: {f: 'in-froin', cap: 'Yellow CSF that clotted by itself: the protein is extremely high. Cause here: severe varicella zoster infection.'}, p: `| Cause | Cells | Glucose |
| Bacterial | Often over 1,000, neutrophils | Very low |
| Viral | 5 to 1,000, lymphocytes | Normal |
| TB | 5 to 500, lymphocytes or mixed | Very low |
| Fungal | 5 to 500, lymphocytes | Low |

Protein is raised in all four: mildly in viral, most in TB. Pressure is high in bacterial, TB and above all [[cryptococcal::lab.html#infect/csf/f1]] meningitis.

Two patterns without infection:

- [[Guillain-Barré syndrome::lab.html#infect/csf/g1]]: protein up, cells normal. Over 50 cells makes you doubt it.
- [[Subarachnoid haemorrhage::lab.html#infect/csf/s1]]: red cells and yellow colour.`, q: {q: '220 white cells, mostly lymphocytes, protein 2.4 g/L, glucose ratio 0.23. Three weeks of headache. Most likely?', o: ['Tuberculous meningitis', 'Viral meningitis', 'Guillain-Barré syndrome', 'A normal variant'], a: 'Tuberculous meningitis', w: 'Lymphocytes suggest a virus, but the glucose is far too low and the illness too long.'}, tool: {n: 'Try it: CSF trainer', d: 'Eleven reports. Read the table, name the pattern, choose the next step.', h: 'lab.html#infect/csf'}},
   {h: 'Blood in the tube', v: {f: 'in-csf-xantho', cap: 'Left: yellow CSF (xanthochromia). Right: normal.'}, p: `Blood from the needle, or blood that was there before?

| Needle | Haemorrhage |
| Clears from tube 1 to tube 4 | Same in all tubes |
| Colourless after spinning | **Yellow** after spinning |

Clearing alone is not reliable; the colour counts more. The yellow colour needs time. For a suspected haemorrhage with a normal CT, puncture **12 hours or more** after the onset.

**Correction**: take off 1 white cell for every 1,000 red cells. With 9,000 red and 12 white cells, 9 came from the blood and 3 are left.`, d: `The factor is only an estimate. Some laboratories use 500 to 1. If you know the blood count, subtract: CSF red cells × blood white cells ÷ blood red cells.

In newborns the correction made the test miss some viral meningitis. A corrected count never overrules a sick patient.

In a large study, fewer than 2,000 red cells per µL in the last tube together with no yellow colour excluded a burst aneurysm.`},
   {h: 'Five traps', v: {f: 'in-indiaink', cap: 'India ink: capsules of Cryptococcus. In advanced HIV this can be the only clear clue.'}, p: `1. **Early bacterial meningitis** may have few cells. One third of proven cases have under 1,000.
2. **Early viral meningitis** may show neutrophils.
3. **Tablets before** the puncture empty the stain and the culture. Cells and glucose stay abnormal; PCR helps.
4. **Weak immunity**: few cells, even with many germs.
5. **HSV encephalitis** can have [[no cells at all::fig:in-hsv-dwi~HSV encephalitis on diffusion MRI. The CSF of this patient had no white cells.]] on the first day.

If the first puncture does not fit the patient, **repeat it** after 2 to 3 days.`}],
  k: ['No scan is needed first unless there is a focal sign, seizure, bad pupils, falling GCS or a reason for a mass.', 'Pressure, look, cells, protein, glucose against blood, stain.', 'Low glucose: bacteria, TB or fungus.', 'Bloody tap: 1 white per 1,000 red cells, as a rough guide.', 'If the CSF and the patient disagree, trust the patient and repeat it.'],
  x: [{q: 'CSF: 14,000 red cells, 200 white cells, colourless after spinning. How many white cells are unexplained by the blood?', o: ['About 186', 'About 14', 'About 60', 'None'], a: 'About 186', w: '14,000 red cells bring about 14 white ones. 186 are left, so this is a true rise: meningitis is likely.'}, {q: 'The laboratory reports CSF glucose 3.0 mmol/L in a diabetic whose blood glucose is 15. How do you read it?', o: ['Low: the ratio is 0.2', 'Normal: it is over 2.6', 'High: he is diabetic', 'It has no meaning at all'], a: 'Low: the ratio is 0.2', w: 'Always compare with the blood taken just before the puncture.'}, {q: 'A man with thunderclap headache 3 hours ago has a normal CT, read as definitely normal by a neuroradiologist. When is xanthochromia worth looking for?', o: ['From about 12 hours after the onset', 'Right now, within the first hours', 'Only after two weeks have passed', 'At any time, timing does not matter'], a: 'From about 12 hours after the onset', w: 'Red cells must break down first. A modern CT within 6 hours is already very sensitive, so many patients need no puncture.'}],
  r: [['McGill et al. UK joint specialist societies guideline on acute meningitis in adults. J Infect 2016', 'https://doi.org/10.1016/j.jinf.2016.01.007'], ['NICE NG240, sections 1.4 and 1.5. 2024', 'https://www.nice.org.uk/guidance/ng240'], ['Rawson et al. Suspected subarachnoid haemorrhage after a negative CT. Front Neurol 2026', 'https://doi.org/10.3389/fneur.2026.1890313'], ['García-De la Rosa et al. White cells in traumatic lumbar puncture. BMC Pediatr 2022', 'https://doi.org/10.1186/s12887-022-03548-z']]},
]},
{n: 'Manage', d: 'The first hour, and the diseases one by one.', l: [
 {t: 'Treating bacterial meningitis', m: 12, g: ['Put the first hour in the right order', 'Choose antibiotics by age and risk', 'Know who needs prevention, and who must be told'],
  s: [
   {h: 'The first hour', v: {f: 'in-gram-pneumo', cap: 'Pneumococcus. The stain gives a name within an hour, but treatment starts before it.'}, p: `1. **Airway, breathing, circulation, glucose.** Call senior help and intensive care early.
2. **Blood**: two sets of cultures, count, CRP, glucose, PCR, HIV test.
3. **Lumbar puncture**, if safe and at once.
4. **Dexamethasone and antibiotics**, within **one hour** of arrival.
5. Scan if it was needed, then the puncture as soon as it is safe.

If step 3 would cause a real delay, go to step 4. Blood cultures are positive in more than half, so the germ can still be found.

! Outside hospital: do not delay the ambulance. If [[meningococcal disease::lab.html#infect/cases/c6]] is strongly suspected, give ceftriaxone or benzylpenicillin IM or IV while you wait.`, q: {q: 'The patient has a stiff neck and GCS 14. The only doctor who can do the puncture comes in 90 minutes. What do you do?', o: ['Cultures, then antibiotics now', 'Wait, so that the culture is clean', 'Give tablets until she arrives', 'Send for a CT to pass the time'], a: 'Cultures, then antibiotics now', w: 'The limit is one hour from arrival. The puncture is still useful afterwards: cells, glucose and PCR stay abnormal.'}},
   {h: 'Which antibiotic?', v: {f: 'in-listeria', cap: 'Listeria in the brainstem. Ceftriaxone does not treat it.'}, p: `| Patient | Give IV |
| Child over 1 month, adult | Ceftriaxone |
| Over 60, pregnant, weak immunity, diabetes, alcohol | Ceftriaxone **plus** amoxicillin or ampicillin |
| Resistant pneumococci possible | Add vancomycin |
| Encephalitis possible | Add aciclovir |
| Severe penicillin allergy | Chloramphenicol, plus co-trimoxazole if Listeria is a risk; ask an expert |

Usual adult doses: ceftriaxone **2 g every 12 hours**, amoxicillin **2 g every 4 hours**.

Newborns have their own protocol, usually with cefotaxime: ceftriaxone is unsafe in many of them. It must not be mixed with calcium. In babies up to 3 months ask a specialist about amoxicillin for Listeria and about dexamethasone.`, d: `The age for adding amoxicillin differs: the UK and the WHO use 60, some guidelines use 50, and the German guideline gives ampicillin to all adults.

Vancomycin is dosed by weight, 15 to 20 mg/kg every 12 hours in the UK guideline, and adjusted to blood levels. Ask your hospital how common resistant pneumococci are; this decides whether vancomycin is routine.`},
   {h: 'Dexamethasone', v: {f: 'in-csf-pus', cap: 'Pneumococcal pus in the CSF. The immune response to it damages hearing and brain; the steroid dampens it.'}, p: `Dying bacteria release material that inflames the brain. Dexamethasone reduces this. It lowers hearing loss, and in pneumococcal disease also deaths.

- Dose in adults: **10 mg IV every 6 hours**.
- First dose **with or just before** the antibiotic. If forgotten, it can still be given within 12 hours.
- **Continue for 4 days** in pneumococcus and Hib.
- **Stop** if another germ is found, such as meningococcus or Listeria.

It is not used routinely in meningococcal sepsis. Never delay the antibiotic to wait for it.`, q: {q: 'After a day the culture grows Listeria. What about dexamethasone?', o: ['Stop it', 'Continue for 4 days', 'Double the dose', 'Change to tablets'], a: 'Stop it', w: 'The benefit is shown for pneumococcus and Hib only.'}},
   {h: 'When the germ is known', v: {f: 'in-gram-csf', cap: 'Gram stain of CSF: large pink neutrophils and many tiny dots in pairs between them. Meningococcus grew.'}, p: `| Germ | Usual days (NICE) |
| Meningococcus | 5 |
| Haemophilus influenzae b | 7 |
| Pneumococcus | 10 |
| No germ found | 10 |
| Group B streptococcus | 14 |
| Listeria, coliforms | 21 |

These are for patients who have recovered by then. Drugs: ceftriaxone for most, **amoxicillin or ampicillin for Listeria**. The laboratory result may allow a narrower drug.`},
   {h: 'If the patient gets worse', v: {f: 'in-ventriculitis', cap: 'Diffusion MRI: pus lies at the back of both ventricles (here in TB meningitis).'}, p: `About half of adults have a complication. Repeat the scan if the patient is not better, or is worse.

- **Brain swelling** (10 to 30%): raise the head, normal sodium, intensive care.
- **Stroke** (15 to 40%): inflamed arteries or clotted veins.
- **Seizures** (15 to 30%): treat them; think of EEG if the patient does not wake.
- **Hydrocephalus** (10 to 15%): a drain.
- **Pus**: [[empyema::lab.html#infect/pics/emp]], abscess, ventriculitis.
- **Low sodium**, septic shock, clotting failure.

**Hearing loss** affects 10 to 30%. Test hearing within 4 weeks of recovery, because the cochlea can turn to bone and an implant then becomes difficult.`},
   {h: 'Protect the others', v: {f: 'in-rash', cap: 'Meningococcal purpura. This diagnosis also concerns the family.'}, p: `**Isolate** the patient until 24 hours of effective antibiotic. **Notify** public health on the same day, on suspicion. In Saudi hospitals this goes through the HESN system.

**Close contacts** of meningococcal disease (household, kissing, mouth-to-mouth) get one of these as soon as possible (adult doses):

- ciprofloxacin 500 mg once (adults, not in pregnancy)
- ceftriaxone 250 mg IM once (fits pregnancy)
- rifampicin 600 mg every 12 hours for 2 days

Strains resistant to ciprofloxacin have been found among pilgrims, so public health may choose another drug.

**Hajj and Umrah**: the ACWY vaccine is required at least **10 days** before arrival. A conjugate vaccine is valid for 5 years, a polysaccharide one for 3.`, tool: {n: 'Try it: name the germ', d: 'Stains, tubes and rashes. Learn them, then take the test.', h: 'lab.html#infect/pics/test'}}],
  k: ['Antibiotics within one hour of arrival; nothing on the list is a reason to wait.', 'Ceftriaxone for all, plus amoxicillin for Listeria risk.', 'Dexamethasone with the first dose; 4 days for pneumococcus and Hib.', 'Notify at once and treat close contacts.', 'Test the hearing before you say goodbye.'],
  x: [{q: 'A pregnant woman of 28 has bacterial meningitis. Which first treatment is right?', o: ['Ceftriaxone, amoxicillin, dexamethasone', 'Ceftriaxone, ciprofloxacin, dexamethasone', 'Ceftriaxone and dexamethasone only', 'Amoxicillin and gentamicin only'], a: 'Ceftriaxone, amoxicillin, dexamethasone', w: 'Pregnancy is a risk for Listeria.'}, {q: 'A nurse who measured the blood pressure of a boy with meningococcal meningitis asks for ciprofloxacin. The mother who sleeps beside him does not. Who needs it?', o: ['The mother', 'The nurse', 'Both of them', 'Neither'], a: 'The mother', w: 'Prevention is for close, long contact or contact with secretions. Brief ordinary care does not count.'}, {q: 'Day 3 of pneumococcal meningitis: fever returns, and the patient is hard to wake. What is the best next step?', o: ['Scan the head today', 'Wait for day 10', 'Stop dexamethasone only', 'Change to tablets'], a: 'Scan the head today', w: 'Think of hydrocephalus, empyema, stroke, venous thrombosis and swelling. Look at the sodium and think of seizures too.'}],
  r: [['NICE NG240, sections 1.6 to 1.13. 2024', 'https://www.nice.org.uk/guidance/ng240'], ['Klein et al. German guidelines on acute bacterial meningitis in adults. Neurol Res Pract 2023', 'https://doi.org/10.1186/s42466-023-00264-6'], ['WHO guidelines on meningitis diagnosis, treatment and care. 2025', 'https://www.ncbi.nlm.nih.gov/books/NBK614846/'], ['Saudi Ministry of Health. Health regulations for Umrah 1447H (2026)', 'https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf']]},
 {t: 'Encephalitis: herpes first, then immune', m: 12, g: ['Start aciclovir at the right moment', 'Recognise HSV on MRI and CSF', 'Suspect NMDA receptor and LGI1 encephalitis'],
  s: [
   {h: 'The person is different', v: {f: 'in-hsv', cap: 'FLAIR MRI: HSV in the right medial temporal lobe (A) and insula (B).'}, p: `Encephalitis is inflammation of the brain tissue. Think of it when a **change in behaviour, memory, speech or consciousness** appears over hours to weeks with one of these: fever, seizure, focal sign, cells in the CSF, or an abnormal MRI or EEG.

Two groups matter most because they can be treated:

- **Infection**, first of all herpes simplex virus (HSV).
- **Immune**: antibodies against proteins on nerve cells.

In 20 to 70% of patients no cause is found. Do not stop looking early.`, q: {q: 'Which history suggests encephalitis more than meningitis?', o: ['He puts salt in his tea and calls his son by the wrong name', 'He has a severe headache and asks for a dark room', 'His neck is stiff and he vomits twice', 'He has a fever and a sore throat'], a: 'He puts salt in his tea and calls his son by the wrong name', w: 'Changed behaviour and language come from the brain itself.'}},
   {h: 'Herpes simplex: treat on suspicion', v: {f: 'in-hsv-dwi', cap: 'Diffusion MRI in HSV: both temporal lobes, both insulae and the cingulate, more on the left.'}, p: `HSV is the most common cause of single cases of encephalitis in adults. It damages the [[medial temporal lobe::anat.html#body/deep/dp:hippocampus_L]], insula, lower frontal lobe and cingulate. So patients have fever, confusion, **odd smells or déjà vu**, wrong words and seizures.

**IV aciclovir 10 mg/kg every 8 hours**, as soon as you suspect it, ideally within **6 hours** of arrival. Give fluids and lower the dose if the kidneys are weak.

Untreated, it is often fatal. Survivors are often left with memory loss or epilepsy.

! Do not wait for the MRI, the puncture or the PCR.`},
   {h: 'Prove it, or stop safely', v: {f: 'in-hsv-ct', cap: 'HSV some days later: swelling of the right hemisphere, midline pushed 11.2 mm. This patient needed the skull opened.'}, p: `- **MRI** with diffusion within 24 hours, at most 48. CT is often normal early.
- **CSF**: lymphocytes, raised protein, normal glucose, sometimes red cells. It can have [[no cells::lab.html#infect/pics/hsd]].
- **HSV PCR**: very good, but can be negative in the first 3 days. **Repeat** the puncture after 2 to 3 days if you still suspect it.
- **EEG** if the patient does not wake or has subtle jerks.

Stop aciclovir only if suspicion is low **and** all three are true: PCR negative on a sample taken more than 72 hours after the first neurological signs, normal CSF cells, and no temporal lesion on MRI.

Proven HSV: IV for **at least 14 days**, 21 or more if immunity is weak or recovery is slow.`, q: {q: 'Day 1: PCR negative, but the left temporal lobe is bright on MRI. What do you do?', o: ['Continue aciclovir and repeat the PCR', 'Stop aciclovir and start steroids', 'Stop aciclovir and discharge him', 'Change to tablets for a week'], a: 'Continue aciclovir and repeat the PCR', w: 'An early sample can be falsely negative.'}},
   {h: 'NMDA receptor encephalitis', v: {f: 'in-edb', cap: 'EEG: fast ripples ride on slow waves (extreme delta brush), a pattern seen in some patients.'}, p: `Mostly **young women and children**. The course is often like a story in steps:

1. A mild fever or headache.
2. Within days: anxiety, false beliefs, no sleep. Many first see a psychiatrist.
3. Seizures, loss of speech, **chewing and grimacing movements**.
4. Coma, unstable pulse, pressure, temperature and breathing.

The MRI is often **normal**. Test **CSF and serum** for the antibody. Look for an [[ovarian teratoma::fig:in-teratoma~MRI of the pelvis: a teratoma of the left ovary (arrows).]].

It can also follow HSV. If someone gets worse again **weeks after** HSV encephalitis, test for these antibodies.`, tool: {n: 'Try it: a student who changed', d: 'Follow one patient from the first clinic to the treatment.', h: 'lab.html#infect/cases/c8'}},
   {h: 'LGI1 encephalitis', v: {f: 'in-limbic', cap: 'FLAIR MRI, front view: both medial temporal lobes are bright (boxes). LGI1 antibodies.'}, p: `Usually over 50, more often men. Three clues:

- **Faciobrachial dystonic seizures**: a jerk of the face and arm on one side, a few seconds long, many times a day. The EEG is often silent.
- **Low sodium**, in about half.
- Memory loss over weeks, with odd behaviour.

The jerks often come **before** the memory loss. They respond better to steroids than to antiseizure drugs. Early treatment protects memory.

It is a treatable cause of what looks like fast dementia.`},
   {h: 'Treating the immune forms', v: {f: 'in-teratoma', cap: 'MRI: a teratoma of the left ovary (arrows). Removing it is part of the treatment.'}, p: `Start when infection is reasonably excluded. **Do not wait** weeks for the antibody result.

| Step | What |
| First | IV methylprednisolone, IVIG, or plasma exchange, often two together |
| Not better | Rituximab or cyclophosphamide |
| Always | Look for a tumour and remove it |

Care around it: seizures, sleep, movements, pulse and pressure, often in intensive care for weeks.

Most patients with NMDA receptor encephalitis recover well, but over **months to years**. In 12 to 25% it returns.`}],
  k: ['Fever plus a changed person: IV aciclovir now.', 'HSV: temporal lobes and insula, both sides but uneven.', 'One early negative PCR does not exclude HSV.', 'Psychosis with seizures, face movements and an unstable pulse: NMDA receptor.', 'Brief face and arm jerks with low sodium: LGI1.'],
  x: [{q: 'A woman of 60 forgets things for four weeks. Her sodium is 126 and her left face and arm jerk 30 times a day. What do you send?', o: ['LGI1 antibodies in blood and CSF', 'A genetic test for Huntington disease', 'Serum ammonia and copper levels', 'A skin biopsy for small fibres'], a: 'LGI1 antibodies in blood and CSF', w: 'Faciobrachial dystonic seizures with a low sodium. Do not label it dementia.'}, {q: 'Four weeks after HSV encephalitis a boy develops writhing movements and stops speaking. HSV PCR is now negative. What is likely?', o: ['NMDA receptor encephalitis after HSV', 'Aciclovir resistance of the virus', 'A normal stage of recovery', 'A new bacterial meningitis'], a: 'NMDA receptor encephalitis after HSV', w: 'The infection can trigger the antibodies. Test the CSF and treat with immunotherapy.'}, {q: 'Fever and confusion since this morning. The MRI is booked for tomorrow. When does aciclovir start?', o: ['Now', 'After the MRI', 'When the PCR is positive', 'If a seizure occurs'], a: 'Now', w: 'Ideally within 6 hours of arrival.'}],
  r: [['Granerod et al. EAN and ESCMID guideline on infectious encephalitis in adults. Eur J Neurol 2026', 'https://doi.org/10.1111/ene.70647'], ['Pădureanu et al. Anti-NMDA receptor encephalitis: a review. Brain Sci 2025', 'https://doi.org/10.3390/brainsci15050518'], ['Chen et al. Anti-LGI1 encephalitis: 87 patients. Front Neurol 2025', 'https://doi.org/10.3389/fneur.2025.1703647']]},
 {t: 'Abscess, empyema and the ring on the scan', m: 12, g: ['Recognise a brain abscess without fever', 'Work through a ring-enhancing lesion', 'Not miss a spinal epidural abscess'],
  s: [
   {h: 'Brain abscess', v: {f: 'in-abscess', cap: 'One patient: oedema (a), a bright centre on diffusion (b), a smooth ring after contrast (c), and a second abscess (d).'}, p: `First the tissue is inflamed (cerebritis). Over one to two weeks a wall forms around the pus.

**Headache** is the main complaint. Then a focal sign, a seizure or sleepiness. **Fever is often missing**, and blood tests may be normal.

Sources: [[ear and mastoid::lab.html#infect/ring/oto]] (temporal lobe, cerebellum), sinus and teeth (frontal lobe), blood (often several, MCA area), surgery or injury.

Do **not** do a lumbar puncture when you suspect an abscess. It rarely finds the germ and can cause herniation.

If a sudden headache is followed by coma, the abscess may have burst into the ventricle.`, q: {q: 'Headache for ten days, a clumsy hand, temperature 37.2. Why is an abscess still possible?', o: ['Many patients have no fever', 'Fever appears only in children', 'An abscess never causes headache', 'A clumsy hand excludes a tumour'], a: 'Many patients have no fever', w: 'Do not wait for the full triad of headache, fever and focal sign.'}},
   {h: 'The ring: what to look at', v: {f: 'in-ring-gbm', cap: 'Glioblastoma: a thick, uneven ring with lace-like strands inside (white arrows).'}, p: `Many diseases make a ring after contrast. Ask five questions:

1. **Wall**: thin and smooth ([[abscess::lab.html#infect/ring/abs]]) or thick and uneven ([[tumour::lab.html#infect/ring/gbm]])?
2. **Centre on diffusion**: bright with a dark ADC suggests pus.
3. **Closed or open**: an [[open ring::lab.html#infect/ring/msor]] suggests demyelination.
4. **How many, and where**: many at the grey-white border suggests spread by blood.
5. **Who**: HIV, cancer, TB contact, MS, country of origin.

A bright centre is a strong hint, not proof. Some [[glioblastomas::lab.html#infect/ring/gbd]], tuberculomas and metastases do it too.`, tool: {n: 'Try it: rings side by side', d: 'Fifteen real rings with a known cause. Compare two, then test yourself.', h: 'lab.html#infect/ring/compare'}},
   {h: 'The ring: clues by cause', v: {f: 'in-toxo-target', cap: 'Toxoplasmosis in the left basal ganglia: rings within rings on T2 (a), and a bright knot on the wall after contrast (b).'}, p: `| Cause | Clue |
| Abscess | Bright centre on diffusion |
| Glioblastoma | Thick wall, one lesion, crosses the midline |
| Metastasis | Often several, known cancer |
| Toxoplasma | HIV, CD4 under 100, basal ganglia, target |
| [[Tuberculoma::lab.html#infect/ring/tbm]] | Cluster of rings, TB elsewhere |
| [[Cysticercus::lab.html#infect/ring/ncc]] | Small, [[a dot inside::fig:in-ncc-dot~Coronal FLAIR: a cyst with a dot, the head of the worm.]], pork areas |
| [[Demyelination::lab.html#infect/ring/ms]] | Open or faint ring, little pressure |
| [[Old haematoma::lab.html#infect/ring/hae]] | Black iron rim |

Avoid steroids before a biopsy if **lymphoma** is possible and the patient is safe: it can melt away and hide the diagnosis.`},
   {h: 'Treating an abscess', v: {f: 'in-otogenic', cap: 'Abscess above an infected ear: bright on diffusion (A), dark on ADC (B), oedema on FLAIR (C).'}, p: `1. **Neurosurgery** today: drain or remove it as soon as possible. It treats, and it names the germ.
2. **Antibiotics**: a third-generation cephalosporin plus **metronidazole**, IV.
3. **Duration**: 6 to 8 weeks IV; 4 weeks may be enough after complete removal.
4. **Find the source** and treat it: ear, sinus, tooth, heart, lung.
5. **Dexamethasone** only for dangerous swelling.

May antibiotics wait for the pus? Only if the patient is **not severely ill** and surgery is within **24 hours**. In a sleepy or septic patient, or with meningitis, start at once.

Repeat the MRI if there is any decline.`, q: {q: 'A man with an abscess becomes drowsy. Theatre is free in six hours. What about antibiotics?', o: ['Give them now', 'Wait for the pus', 'Wait for the culture', 'Give one tablet'], a: 'Give them now', w: 'The option to wait is only for patients who are not severely ill.'}},
   {h: 'Subdural empyema', v: {f: 'in-empyema', cap: 'Diffusion (A): a bright strip of pus over the left hemisphere. FLAIR (B): the whole collection. It followed surgery.'}, p: `Pus spreads quickly in the thin space under the dura. The usual source is a **frontal sinus** in a teenager or young man, or an earlier operation.

Clues: fever, severe headache, a swollen eyelid or forehead, seizures, weakness on one side. The patient gets worse in **hours to days**.

CT can look nearly normal or like an old subdural haematoma. If you suspect it, ask for **MRI with diffusion and contrast**.

It is an emergency: **surgery**, antibiotics, seizure control. Veins may clot, so look at them on the scan.`},
   {h: 'Spinal epidural abscess', v: {f: 'in-sea', cap: 'Sagittal MRI: pus behind the cord from T5 to T10 (arrows).'}, p: `Fever, back pain and weakness are the classic three. In published series the full set was present in only **8 to 40%**. Early on there is only **back pain**.

Risks: diabetes, injection drugs, dialysis, a skin infection, a spinal procedure, weak immunity. The usual germ is **Staphylococcus aureus**.

! Back pain plus fever, or plus one of these risks: press on each vertebra, test the legs, ask about the bladder, send CRP and blood cultures, and get an **MRI of the whole spine**.

Weakness means surgery now. How the legs are **before** surgery decides how they will be after.`}],
  k: ['Headache plus a new focal sign: scan, do not puncture.', 'Bright centre on diffusion: pus until shown otherwise.', 'Abscess: drain, cephalosporin plus metronidazole, 6 to 8 weeks.', 'Empyema gets worse in hours; it needs surgery.', 'Back pain with fever or a risk factor: MRI of the whole spine.'],
  x: [{q: 'After contrast a lesion has a smooth ring. The centre is dark on diffusion and bright on ADC. Which is least likely?', o: ['Pyogenic abscess', 'Metastasis', 'Glioblastoma', 'Toxoplasmosis'], a: 'Pyogenic abscess', w: 'Untreated pus restricts diffusion: bright on diffusion, dark on ADC.'}, {q: 'A 16-year-old with sinusitis has fever, a swollen forehead, a seizure and a weak leg. CT shows a thin dark strip along the midline. What is it?', o: ['Subdural empyema', 'Old subdural haematoma', 'Normal for his age', 'Viral meningitis'], a: 'Subdural empyema', w: 'Call neurosurgery now and start IV antibiotics. The strip can be thin even when he is very ill.'}, {q: 'A dialysis patient has back pain for a week and fever since yesterday. His legs are strong. What is right?', o: ['MRI of the whole spine today', 'Pain relief and review in a week', 'X-ray, and MRI if weakness starts', 'Physiotherapy after the fever'], a: 'MRI of the whole spine today', w: 'The best time to find it is before weakness starts.'}],
  r: [['Dyckhoff-Shen et al. The ESCMID brain abscess guideline, ten key questions. J Neurol 2024', 'https://doi.org/10.1007/s00415-023-12168-1'], ['McKinley et al. Spinal epidural abscess: case and review. Infect Dis Rep 2026', 'https://doi.org/10.3390/idr18040068'], ['Ghazanfar et al. Brain abscess and a lung shunt. BMC Neurol 2026', 'https://doi.org/10.1186/s12883-026-05220-w']]},
 {t: 'TB, brucella, syphilis, HIV and prions', m: 14, g: ['Treat TB meningitis before it is proven', 'Recognise neurobrucellosis', 'Sort brain disease in HIV by scan and CD4 count'],
  s: [
   {h: 'Tuberculous meningitis', v: {f: 'in-tb-basal', cap: 'MRI after contrast: thick white exudate around the base of the brain (taken during treatment).'}, p: `Headache, low fever and weight loss for **days to weeks**, then confusion, **sixth nerve palsy**, stroke, coma.

The exudate sits at the **base**. It traps nerves (palsies), arteries (strokes) and CSF (hydrocephalus).

[[CSF::lab.html#infect/csf/t1]]: lymphocytes, high protein, very low glucose. Send at least 6 mL for the rapid PCR test (Xpert Ultra) and culture. **No single negative test excludes it**; the PCR finds about two thirds.

! Start treatment on suspicion. How awake the patient is at the start predicts the outcome.

- **Drugs**: rifampicin, isoniazid, pyrazinamide, ethambutol. Adults: 12 months in all.
- **Dexamethasone** for people without HIV; case by case with HIV. New HIV drugs usually wait 4 to 8 weeks.
- Watch for hydrocephalus and low sodium.`, d: `In the HARVEST trial (2025, 499 adults) about 35 mg/kg of rifampicin did not lower deaths at six months: 44.6% against 40.7% with the standard dose.

About one patient in five gets worse on correct treatment after 20 to 60 days, from inflammation. It is treated with steroids; the TB drugs go on.

A [[tuberculoma::lab.html#infect/ring/tbm]] can exist without meningitis and cause only seizures.`},
   {h: 'Neurobrucellosis', v: {f: 'in-brucella', cap: 'MRI after contrast: a Brucella abscess in the right temporal lobe. It pressed on the MCA and caused a stroke.'}, p: `Brucellosis is endemic in Saudi Arabia: 37,477 cases were registered from 2004 to 2012. The source is **raw milk and cheese**, or work with animals.

In the nervous system it can look like almost anything: slow meningitis, **hearing loss**, stiff legs, root pain, stroke, low mood. The CSF looks like TB.

Test **serology and culture** in blood and CSF.

Treat with three drugs: **ceftriaxone** 2 g every 12 hours for about the first month, with **doxycycline** 100 mg twice daily and **rifampicin** 600 to 900 mg daily. The two tablets go on for months, about 4 to 6 in the largest study, until the CSF is normal. Lasting hearing loss occurred in about 10%.`, q: {q: 'A shepherd has four months of sweats, back pain and hearing loss. CSF: 90 lymphocytes, low glucose. TB PCR is negative. Next?', o: ['Brucella tests in blood and CSF', 'A hearing aid and review', 'Stop looking, it is viral', 'A brain biopsy this week'], a: 'Brucella tests in blood and CSF', w: 'Exposure, sweats, back pain and hearing loss make it likely. TB stays on the list until something is proven.'}},
   {h: 'HIV: the ring and the white patch', v: {f: 'in-pml', cap: 'PML: a change of the left frontal white matter up to the edge of the cortex, without swelling (T2, FLAIR, T1).'}, p: `| | Toxoplasmosis | PML | Lymphoma |
| Scan | [[Rings::lab.html#infect/ring/toxm]], swelling | White matter, no swelling | One lesion, often by a ventricle |
| Course | Days | Weeks to months | Weeks |

**Toxoplasmosis**: CD4 usually under 100, IgG positive. Treat first: pyrimethamine, sulfadiazine and leucovorin, or co-trimoxazole, for at least 6 weeks. Over 90% are better by day 14. If not, **biopsy**.

**PML**: JC virus kills the cells that make [[myelin::fig:os-glia~The oligodendrocyte makes the myelin of the brain. JC virus attacks it.]]. It also occurs with **natalizumab**. Test the CSF for JC virus. The treatment is to restore immunity: HIV drugs, or stop the MS drug.`},
   {h: 'Cryptococcal meningitis', v: {f: 'in-indiaink', cap: 'Cryptococcus in India ink: each yeast has a clear halo, its capsule.'}, p: `Mostly HIV with a low CD4 count, transplant or steroids; now and then a healthy person.

Headache for weeks, little fever, a soft neck. **Swollen discs** and failing vision come from very high pressure. Send the **cryptococcal antigen** in blood and CSF.

Two treatments, both needed:

- **Fungus**: one dose of liposomal amphotericin B 10 mg/kg, with flucytosine and fluconazole for 14 days. Then fluconazole alone for months.
- **Pressure**: over 25 cm, drain by [[lumbar puncture::lab.html#infect/csf/f1]], again and again.

Steroids do harm here. HIV drugs start 4 to 6 weeks later, because a fast immune recovery can inflame the brain.`, q: {q: 'His vision fades on day 3 although he gets the right antifungal drugs. The CT shows no mass. What helps now?', o: ['Lumbar puncture to lower the pressure', 'Dexamethasone for two weeks', 'Acetazolamide by mouth', 'Starting HIV drugs today'], a: 'Lumbar puncture to lower the pressure', w: 'Pressure is a main cause of blindness and death in this disease.'}},
   {h: 'Neurosyphilis', v: {f: 'in-crypto-enh', cap: 'Enhancing meninges after contrast (here from Cryptococcus). Early syphilis can inflame the meninges in the same way.'}, p: `| Stage | Picture |
| Early | Meningitis, stroke in a young person, eye or ear loss |
| Late: general paresis | Dementia, change of character |
| Late: tabes dorsalis | Stabbing pains, no reflexes, unsteady in the dark |

**Argyll Robertson pupils** are small, do not react to light, but narrow for near vision.

Test blood in stroke of the young, unexplained dementia, uveitis or sudden hearing loss. If positive with neurological signs, do a puncture. CSF **VDRL** is specific, but a negative result does not exclude it.

Treat with **IV penicillin G for 14 days**; ceftriaxone is the alternative. Test for **HIV**. Fever in the first day of treatment is a known reaction (Jarisch-Herxheimer).`},
   {h: 'Creutzfeldt-Jakob disease', v: {f: 'in-cjd', cap: 'Diffusion MRI: bright ribbons along the cortex of the left hemisphere (red arrows) and the left caudate (yellow).'}, p: `Not a germ but a **prion**: a protein folded wrongly that makes others fold wrongly. It cannot be cured and is fatal, usually within a year. Most cases appear without a known cause.

Clues: dementia that gets worse **week by week**, jerks (myoclonus), unsteadiness, failing vision, then silence.

Tests: **diffusion MRI** (cortical ribbon, basal ganglia), CSF **RT-QuIC**, which is very specific, and EEG.

First exclude what can be treated: [[LGI1::lab.html#infect/pics/lim]] and other immune forms, HSV, seizures without jerks, thiamine lack, syphilis.

Tell theatre **before** any operation or biopsy: normal sterilising does not destroy prions.`, tool: {n: 'Try it: test yourself on the scans', d: 'Mixed pictures from all seven lectures.', h: 'lab.html#infect/pics/test'}}],
  k: ['Weeks of headache, a cranial nerve palsy and low CSF glucose: treat for TB now.', 'Raw milk, sweats, back pain, hearing loss: Brucella.', 'HIV with rings: treat toxoplasma, biopsy if not better by day 14.', 'Cryptococcus: the drugs treat the fungus, the needle treats the pressure.', 'Fast dementia: look for a treatable cause before you say prion.'],
  x: [{q: 'HIV, CD4 60. One leg weak for six weeks. MRI: white matter lesion without contrast or swelling. The best single CSF test is', o: ['JC virus PCR', 'Gram stain', 'Oligoclonal bands', 'India ink'], a: 'JC virus PCR', w: 'This is the picture of PML. The rest of the CSF is often nearly normal.'}, {q: 'A man with TB meningitis on day 5 of treatment is harder to wake. Which cause can surgery relieve?', o: ['Hydrocephalus', 'Low sodium', 'Liver injury from the drugs', 'Drug resistance'], a: 'Hydrocephalus', w: 'Scan today. Check sodium and liver tests as well.'}, {q: 'A woman of 66 lost her memory within six weeks and has jerks. What must be done before calling it Creutzfeldt-Jakob disease?', o: ['Exclude immune encephalitis and other treatable causes', 'Start donepezil and see her again after three months', 'Arrange a brain biopsy at once, before other tests', 'Test the family for HIV and hepatitis B and C'], a: 'Exclude immune encephalitis and other treatable causes', w: 'LGI1 encephalitis can look the same and gets better with treatment.'}],
  r: [['Donovan et al. A clinical practice guideline for tuberculous meningitis. Lancet Infect Dis 2026', 'https://doi.org/10.1016/S1473-3099(25)00364-0'], ['Erdem et al. Antibiotic combinations in neurobrucellosis: the Istanbul study. Antimicrob Agents Chemother 2012', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3294949'], ['Govender et al. SAHCS guideline on cryptococcal disease, update. South Afr J HIV Med 2026', 'https://doi.org/10.4102/sajhivmed.v27i1.1789'], ['Klein et al. German guideline on neurosyphilis. Neurol Res Pract 2026', 'https://doi.org/10.1186/s42466-026-00525-0']]},
]}]};
