/* Course: sleep, children and functional disorders. Sources checked in /work/sleep/SOURCES.md. */
(window.COURSES = window.COURSES || {}).sleep = {n: 'Sleep, children and functional disorders', short: 'Sleep and child', lead: 'Six lectures: how to read sleep and its diseases, how to examine the child who is floppy, late or losing skills, and how to recognise and explain functional neurological disorder.',
note: 'Sleep follows the AASM guidelines (2021, 2023, 2025) and the European ones. NF1 and tuberous sclerosis follow the 2021 criteria. New drugs and gene therapies are described as approved in the United States; ask what is licensed in your country. Children\'s doses are left out on purpose: use your paediatric formulary.',
units: [
{n: 'Sleep', d: 'Normal sleep, too much sleep, and trouble in the night.', l: [
 {t: 'Normal sleep and the sleep study', m: 12, g: ['Name the stage from EEG, eyes and chin', 'Describe a normal night at 25 and at 90', 'Choose between actigraphy, home test and full sleep study'],
  s: [
   {h: 'Two forces decide when you sleep', v: {f: 'sl-hypothal', cap: 'The nuclei of the hypothalamus, modelled from MRI. SCh is the clock, LH holds the orexin cells, TM makes histamine.'}, p: `**Sleep pressure** grows with every hour awake and falls during sleep. **The clock** in the suprachiasmatic nucleus says which hours are for sleep. Light in the morning sets it; light late in the evening pushes it later.

The lateral hypothalamus makes **orexin** (also called hypocretin). Orexin holds the waking state steady. Without it, sleep breaks into the day: that is narcolepsy.

How the brainstem keeps us awake is in [[Sleep, arousal and consciousness::course.html#anat/21]].

Most adults need 7 hours or more. Fewer hours with sleepy days is **insufficient sleep**, the first thing to exclude in every sleepy patient.`},
   {h: 'Five stages, three clues', v: {lab: 'sleep/stage/n2', cap: 'Thirty seconds of real N2 sleep: a spindle, then a K-complex.'}, p: `A night is scored in pieces of 30 seconds. Look at the **EEG**, then the **eyes**, then the **chin**.

| Stage | EEG | Eyes and chin |
| [[Awake::lab.html#sleep/stage/w]] | Alpha at the back, eyes closed | Blinks; chin tense |
| [[N1::lab.html#sleep/stage/n1]] | Low, mixed | Eyes roll slowly |
| [[N2::lab.html#sleep/stage/n2]] | Spindles, K-complexes | Eyes still |
| [[N3::lab.html#sleep/stage/n3]] | Large slow waves | Eyes still |
| [[REM::lab.html#sleep/stage/rem]] | Low, fast | Quick eyes; chin flat |

In REM the brain is busy and the muscles are switched off. This paralysis is **atonia**. The eyes and the diaphragm keep moving.`, q: {q: 'Low mixed EEG, quick eye movements in opposite directions, flat chin. The stage?', o: ['REM', 'Awake', 'N1', 'N3'], a: 'REM', w: 'The flat chin separates REM from waking. In N1 the eyes roll slowly.'}, tool: {n: 'Try it: name the stage', d: 'Real strips from three healthy people. Learn the five, then test yourself.', h: 'lab.html#sleep/stage/test'}},
   {h: 'One whole night', v: {lab: 'sleep/night/ok', cap: 'One real night of a healthy man of 34. REM is green, deep sleep is at the bottom.'}, p: `Sleep runs in cycles of about 90 minutes.

- **N3 comes early.** So sleepwalking and sleep terrors come in the first third of the night.
- **REM grows towards morning.** So nightmares and acted-out dreams come late.
- The first REM period usually comes an hour or more after falling asleep.

With age, deep sleep shrinks and waking grows. Compare a healthy woman [[at 25::lab.html#sleep/night/young]] and one [[at 91::lab.html#sleep/night/old]]. An older person who wakes often but feels well by day is not ill.`, q: {q: 'A man shouts and hits at 5 am, never before 3 am. Which stage is most likely?', o: ['REM', 'N3', 'N1', 'N2'], a: 'REM', w: 'REM fills the last part of the night. Trouble from N3 comes in the first hours.'}},
   {h: 'Which test?', v: {f: 'sl-psg-setup', cap: 'An author of a study wears the full set of sensors for polysomnography.'}, p: `| Test | Shows | Use it for |
| Sleep diary, 1 to 2 weeks | Habits | Everyone |
| [[Actigraphy::fig:sl-actigraphy~One week from the wrist. Black is movement, red is night sleep, green marks naps. The wearer has RBD.]] | Rest and activity | Clock problems, too little sleep |
| Home sleep apnoea test | Airflow, effort, oxygen | Likely apnoea, otherwise healthy |
| Full sleep study | Stages, breathing, muscles, video | Violent sleep, unclear cases |
| Nap test (MSLT) | Speed of sleep, early REM | Narcolepsy |

**Polysomnography** is the full sleep study. The **multiple sleep latency test** (MSLT) offers naps through the next day, 2 hours apart.

! Ask the person who shares the room: Does he snore, stop breathing, kick, shout, walk? At what hour? A phone video of one attack is often worth more than a page of history.`},
   {h: 'A sleep history in six questions', v: {f: 'sl-tonsils', cap: 'Tonsils that touch in the midline, in a child with severe sleep apnoea. Look in the throat of every child who snores.'}, p: `1. When do you go to bed, fall asleep, wake? On work days and on free days?
2. Do you fall asleep when you do not want to: reading, in a meeting, **at the wheel**?
3. Do you snore, or wake up gasping?
4. Do your legs make you get up in the evening?
5. Do you do things in your sleep?
6. What do you take: coffee, energy drinks, tablets, shift work?

The **Epworth score** (0 to 24) measures sleepiness; up to 10 is normal. **Tired** is not the same as **sleepy**: a tired person who lies down at noon does not fall asleep.`}],
  k: ['EEG, eyes, chin: in this order.', 'Deep sleep early, REM late. The hour of an attack tells you the stage.', 'REM means quick eyes with silent muscles.', 'Exclude too little sleep before you look for rare disease.'],
  x: [{q: 'A student sleeps from 2 to 7 on weekdays and until noon on Fridays and Saturdays. She dozes in lectures. She has no snoring and no weakness. First step?', o: ['More sleep, with a diary', 'Laboratory sleep study', 'Modafinil in the morning', 'An MRI of the brain'], a: 'More sleep, with a diary', w: 'Five hours on work days and long sleep on free days: insufficient sleep. Test further only if she stays sleepy with enough sleep.'},
      {q: 'A healthy woman of 80 wakes three times a night, feels rested and asks for a sleeping tablet. Best answer?', o: ['Explain that this is normal ageing', 'A benzodiazepine for a month', 'A sleep study to be safe', 'An antihistamine at bedtime'], a: 'Explain that this is normal ageing', w: 'Waking rises with age. She has no daytime problem, and sedatives cause falls and confusion.'},
      {q: 'Which patient needs a full laboratory study and not a home test?', o: ['Snorer with a stroke last month', 'Snorer of 40, sleepy, healthy', 'Snorer with high blood pressure', 'Snorer with a thick neck'], a: 'Snorer with a stroke last month', w: 'Home tests are for uncomplicated adults. After stroke, and with heart failure, lung disease, opioids or muscle disease, use polysomnography.'}],
  r: [['Ohayon et al. Sleep from childhood to old age: meta-analysis. Sleep 2004', 'https://doi.org/10.1093/sleep/27.7.1255'], ['Consensus panel. Recommended amount of sleep for a healthy adult. J Clin Sleep Med 2015', 'https://doi.org/10.5664/jcsm.4758'], ['Kapur et al. Diagnostic testing for adult obstructive sleep apnea: AASM guideline. J Clin Sleep Med 2017', 'https://doi.org/10.5664/jcsm.6506'], ['Recordings: CAP Sleep Database and Sleep-EDF Expanded, PhysioNet', 'https://doi.org/10.13026/C2VC79']]},

 {t: 'Too sleepy: apnoea, narcolepsy, hypersomnia', m: 13, g: ['Recognise and test for sleep apnoea', 'Diagnose narcolepsy and cataplexy', 'Choose treatment and talk about driving'],
  s: [
   {h: 'Sort the sleepy patient', v: {f: 'sl-tonguefat', cap: 'Side view MRI in sleep apnoea. In B the fat inside the tongue is coloured.'}, p: `Take the causes in this order, from common to rare:

1. **Too little sleep**, or shift work.
2. **Drugs**: antihistamines, sedatives, opioids, antiseizure drugs, some antidepressants.
3. **Obstructive sleep apnoea**. A 2026 analysis of Saudi studies found it in about 16% of the general adult population.
4. **Other illness**: depression, low thyroid, Parkinson disease, a lesion of the hypothalamus.
5. **Narcolepsy** and **idiopathic hypersomnia**: rare diseases of sleep itself.

! New sleepiness over hours or days is not a sleep disorder. It is reduced consciousness: think of raised pressure, infection, drugs, low glucose, high carbon dioxide.`},
   {h: 'Obstructive sleep apnoea', v: {lab: 'sleep/stage/apn2', cap: 'Three minutes of real sleep. Airflow (top) stops, but chest and belly go on pulling: the throat is closed.'}, p: `In sleep the throat muscles relax. In some people the [[soft palate::fig:sl-dise-velum~The airway behind the palate, open on the left and closed on the right, seen by a camera in a sleeping patient.]] or the [[tongue base::fig:sl-dise-tongue~a and b: the tongue base closes the airway. c: a jaw thrust opens it again.]] closes the airway. Oxygen falls, the brain wakes for a moment, breathing returns. This can happen hundreds of times a night, and the patient does not know it.

- **By night:** snoring, pauses seen by others, gasping, passing urine.
- **By day:** sleepiness, morning headache, poor attention, low mood.
- **Clues:** obesity, thick neck, small jaw, large tonsils, high blood pressure that resists drugs, atrial fibrillation, stroke.

The **apnoea-hypopnoea index** (AHI) counts events per hour. In adults: 5 to 14 mild, 15 to 29 moderate, 30 or more severe.

**Effort without airflow** is obstructive. **No effort and no airflow** is central: think of heart failure, opioids, brainstem disease.`, q: {q: 'A sleepy, obese man has a negative home sleep test. What next?', o: ['Laboratory sleep study', 'Reassurance only', 'Trial of modafinil', 'STOP-BANG score'], a: 'Laboratory sleep study', w: 'Home tests miss cases. A negative or unclear one must be followed by polysomnography.'}},
   {h: 'Treat the airway', v: {f: 'sl-cpap', cap: 'CPAP at home: pump, hose and nasal mask. The air pressure splints the throat open.'}, p: `- **CPAP** first for moderate or severe disease and for anyone who is sleepy. It works only when worn, so solve mask problems in the first week.
- **Weight loss.** In people with obesity, tirzepatide cut the AHI by 25 events an hour in a year, against 5 with placebo.
- **[[Jaw-advancing device::fig:sl-mad~Two devices. The screws (arrows) bring the lower jaw forward.]]** for milder disease or if CPAP fails.
- **No alcohol or sedatives** in the evening; sleep on the side.
- **Children:** remove tonsils and adenoids first in most.

CPAP treats sleepiness and lowers blood pressure. Trials have not shown that it prevents heart attacks or strokes.`, tool: {n: 'Try it: the tired truck driver', d: 'A practice patient. Decide on the test, the treatment and the driving.', h: 'lab.html#sleep/cases/driver'}},
   {h: 'Narcolepsy', v: {f: 'sl-orexin', cap: 'Hypothalamus stained for orexin. Left: normal. Right: narcolepsy type 1, only a few cells left.'}, p: `Narcolepsy often starts in the teens. The orexin cells are gone, most likely destroyed by the immune system.

- **Sleep attacks** every day for 3 months or more. A short nap refreshes.
- **Cataplexy:** sudden weakness with laughter or surprise, seconds to 2 minutes, **fully awake**. It may be only a dropping jaw or buckling knees.
- **Sleep paralysis** and **vivid images** on falling asleep or waking.
- **Broken night sleep** and weight gain.

**Type 1** has cataplexy or low orexin in the CSF (110 pg/mL or less). **Type 2** has neither.

**Tests:** a night study, then the MSLT. Falling asleep in 8 minutes or less on average, with **2 or more sleep-onset REM periods**, supports the diagnosis. [[REM within 15 minutes::lab.html#sleep/night/narco]] of falling asleep at night counts as one of the two.`, d: `Antidepressants suppress REM and can hide the finding. They are stopped before the test only by the prescriber, slowly, and never for the test alone in someone at risk. In a study of 227 untreated patients with type 1 on two nights, early REM was present on both nights in 42% and on neither in 22%. A normal night does not exclude narcolepsy.`, q: {q: 'A girl of 15 slides to the floor when she laughs, awake, for 20 seconds. Which bedside finding fits during the attack?', o: ['Reflexes are lost, awareness is kept', 'Eyes are closed and she resists opening', 'She bites the side of her tongue', 'Her pulse stops for ten seconds'], a: 'Reflexes are lost, awareness is kept', w: 'Cataplexy is REM atonia that breaks into waking. Tone and reflexes go; the mind stays clear.'}},
   {h: 'Treat narcolepsy', v: {f: 'sl-mslt', cap: 'One patient with narcolepsy type 1. A: normal-looking night. B: nap test next day with REM (red) in three of four naps.'}, p: `**For everyone:** regular nights, one or two planned naps of 15 to 20 minutes, a letter to school or work.

| Problem | Options |
| Sleepiness | Modafinil, pitolisant, solriamfetol, oxybate |
| Cataplexy | Oxybate, venlafaxine, pitolisant |
| Both, type 1 | Oveporexton (new) |

- **Modafinil** and **pitolisant** can make hormonal contraception fail, also for weeks after the last dose. Modafinil is not used in pregnancy: it may cause malformations. UK advice: effective contraception until 2 months after stopping.
- **Oxybate** is taken at night and must never be mixed with alcohol or sedatives.
- **Oveporexton** switches on the orexin-2 receptor: the first drug that replaces the missing signal. The FDA approved it for adults with type 1 in August 2026. Insomnia and frequent urination are common, and it must not be taken with strong CYP3A inhibitors. Ask whether it is available where you work.

Stopping an antidepressant suddenly can bring on severe cataplexy.`},
   {h: 'Idiopathic hypersomnia, and driving', v: {f: 'sl-actigraphy', cap: 'A week of actigraphy from a person with RBD: many daytime naps (green). In hypersomnia such a week shows how long a person really sleeps.'}, p: `**Idiopathic hypersomnia:** long sleep that does not refresh, very hard waking with confusion ("sleep drunkenness"), long useless naps, no cataplexy. The MSLT shows fast sleep with **fewer than two** REM periods, or the patient sleeps 11 hours or more in 24. Exclude too little sleep first. Modafinil has the best evidence.

**Driving.** In a small study (56 drivers with narcolepsy or idiopathic hypersomnia) 61% had had an accident or a near miss.

! Ask every sleepy patient: "Have you ever dozed at the wheel?" If yes: no driving until treated and awake. Write the advice in the notes and follow your national rules.`}],
  k: ['Too little sleep, drugs and apnoea come before rare disease.', 'Effort without airflow is obstructive apnoea.', 'Weak with laughter and fully awake: cataplexy, so narcolepsy type 1.', 'Give driving advice at the first visit and write it down.'],
  x: [{q: 'A man of 52 with heart failure has pauses in breathing at night. The study shows no airflow and no chest or belly movement. This is', o: ['Central sleep apnoea', 'Obstructive sleep apnoea', 'Normal REM sleep', 'Periodic leg movements'], a: 'Central sleep apnoea', w: 'No effort means that the drive to breathe has stopped. Heart failure and opioids are common causes.'},
      {q: 'A woman of 22 sleeps 12 hours, needs three alarms, is confused for an hour and feels worse after naps. MSLT: 6 minutes, one REM period. No drugs, no snoring. Diagnosis?', o: ['Idiopathic hypersomnia', 'Narcolepsy type 1', 'Narcolepsy type 2', 'Insufficient sleep'], a: 'Idiopathic hypersomnia', w: 'Long unrefreshing sleep, sleep drunkenness and fewer than two REM periods. In narcolepsy short naps refresh.'},
      {q: 'A young woman with narcolepsy starts modafinil and takes the pill. What must you tell her?', o: ['The pill may fail; add another method', 'The pill will make her more sleepy', 'She must stop modafinil at weekends', 'Both must be taken at the same hour'], a: 'The pill may fail; add another method', w: 'Modafinil speeds the breakdown of the hormones. It is also avoided in pregnancy.'}],
  r: [['Maski et al. Treatment of central disorders of hypersomnolence: AASM guideline. J Clin Sleep Med 2021', 'https://doi.org/10.5664/jcsm.9328'], ['Bassetti et al. European guideline on narcolepsy. Eur J Neurol 2021', 'https://doi.org/10.1111/ene.14888'], ['Dauvilliers et al. Oveporexton for narcolepsy type 1: two phase 3 trials. N Engl J Med 2026', 'https://doi.org/10.1056/nejmoa2601598'], ['Malhotra et al. Tirzepatide for obstructive sleep apnea and obesity. N Engl J Med 2024', 'https://doi.org/10.1056/nejmoa2404881']]},

 {t: 'Things in the night', m: 13, g: ['Separate NREM parasomnia, RBD and epilepsy', 'Treat restless legs without making them worse', 'Treat insomnia without a tablet first'],
  s: [
   {h: 'Ask the hour, the eyes, the memory', v: {f: 'sl-confarousal', cap: 'Real recording: N2 sleep, a burst of high slow waves, then a confused half-waking.'}, p: `| | NREM parasomnia | RBD | Epilepsy (SHE) |
| Hour | First third | Towards morning | Any |
| Eyes | Open | Closed | Often open |
| Each time | Different | Follows a dream | The same |
| How often | Up to 1 a night | Weeks to nightly | Many a night |
| When woken | Confused | Clear, tells a dream | Usually clear |
| Who | Children | Men over 50 | Teens, adults |

SHE is sleep-related hypermotor epilepsy: [[short, violent, identical attacks::fig:sl-she~A paroxysmal arousal from N3 with epileptic discharges in SHE.]]. These are rules of thumb. When in doubt, get a video and a video sleep study with EEG.`, q: {q: 'A boy of 16 has eight attacks a night. Each lasts 20 seconds with the same cycling of the legs. Most likely?', o: ['Sleep-related epilepsy', 'Sleepwalking', 'REM sleep behaviour disorder', 'Nightmares'], a: 'Sleep-related epilepsy', w: 'Many, short and identical. Parasomnias are rarer in one night and vary.'}},
   {h: 'Sleepwalking, sleep terrors, confusional arousals', v: {lab: 'sleep/stage/n3', cap: 'N3 in a healthy sleeper. NREM parasomnias start from this deep sleep.'}, p: `One part of the brain wakes and another sleeps on. In the past year 5% of children and 1.5% of adults have walked in their sleep. It runs in families, and most children grow out of it.

**Triggers:** lack of sleep, stress, fever, noise, a full bladder, **sleep apnoea**, and drugs, above all **zolpidem**.

**What to do**

- Explain. Do not shake or shout; lead the person back to bed.
- Lock windows and outside doors, block stairs, remove sharp things.
- Regular and longer sleep. Treat snoring. Stop the drug that started it.
- If attacks come at a fixed hour: wake the child 15 to 30 minutes before it, every night for 2 to 3 weeks.
- Clonazepam at night only for dangerous attacks, by a specialist.

Ask for a sleep study if it starts in an adult, is violent, very frequent, or always looks the same.`},
   {h: 'REM sleep behaviour disorder', v: {lab: 'sleep/stage/rbd1', cap: 'REM sleep in a man of 65 with RBD: the eyes move, and the chin and leg fire in bursts.'}, p: `The brake on the muscles fails in REM, and the patient [[acts out his dream::fig:sl-quixote~Don Quixote, asleep, fights a giant from his dream.]]. Compare [[healthy REM::lab.html#sleep/stage/rok]].

**The diagnosis needs two things:** repeated talking or movement in sleep that fits a dream, **and** REM without atonia on a sleep study.

**Why it matters:** without another cause it is often the first sign of Parkinson disease, dementia with Lewy bodies or multiple system atrophy. In 1280 people followed in 24 centres, about **6% a year** changed, and 74% within 12 years. Ask about smell, constipation, dizziness on standing and memory, and look for slowness. See [[Parkinson disease::course.html#move/2]].

Antidepressants can cause it too. In someone under 50, think of narcolepsy.

**Treatment**

1. A safe room: remove weapons, pad furniture, mat on the floor, perhaps separate beds.
2. **Melatonin** or **clonazepam** at night. Avoid clonazepam with falls, dementia or untreated apnoea.
3. Tell the truth about the risk, at the speed that the patient chooses. No drug yet prevents the later disease.`, q: {q: 'Which finding proves REM sleep behaviour disorder in a man who fights in his dreams?', o: ['REM without atonia', 'Loss of smell and taste', 'A late first REM period', 'A normal MRI of the brain'], a: 'REM without atonia', w: 'The graph of stages can look ordinary. You need the muscle channels.'}},
   {h: 'Restless legs', v: {lab: 'sleep/stage/plm', cap: 'Periodic leg movements in deep sleep, about every 25 seconds. Many people with restless legs have them, but the diagnosis comes from the history.'}, p: `Four questions make the diagnosis. The legs have an **urge to move** that is

1. worse at **rest**,
2. better with **movement**,
3. worse in the **evening** or at night,
4. and not explained by cramp, neuropathy or position.

**Measure ferritin and transferrin saturation** in the morning, 24 hours after the last iron. Give iron to adults if ferritin is **75 ng/mL or less** or saturation is under 20%. Children: under 50 ng/mL. A normal haemoglobin does not exclude low iron.

**Remove what makes it worse:** antihistamines, metoclopramide and antipsychotics, many antidepressants, alcohol, caffeine, untreated apnoea.

**Then gabapentin or pregabalin.** Warn about sleepiness and falls, and lower the dose in kidney disease. Pramipexole, ropinirole and rotigotine are **no longer first**: over the years they often cause **augmentation**, where symptoms start earlier in the day, grow and spread to the arms.

! A patient whose restless legs get worse as the dopamine drug goes up has augmentation. Do not raise the dose again, and do not stop it suddenly. Refer.`, tool: {n: 'Try it: legs that will not rest', d: 'A nurse who cannot sit still in the evening.', h: 'lab.html#sleep/cases/legs'}},
   {h: 'Insomnia', v: {lab: 'sleep/night/old', cap: 'A healthy woman of 91: many wakings, and no disease. Waking at night is insomnia only if it troubles the day.'}, p: `**Chronic insomnia:** trouble falling or staying asleep three nights a week for three months, with bad days, in spite of enough time in bed.

Look for apnoea, restless legs, pain, depression, drugs, and work at night.

**First treatment for adults of any age: cognitive behavioural therapy for insomnia (CBT-I)**, in person or by an app. Its core:

- Get up at the same time every day.
- Go to bed only when sleepy. If awake for long, get up and return when sleepy.
- Spend only as much time in bed as you really sleep, then lengthen it.
- Bed is for sleep, not for the phone.

**Drugs** only if CBT-I is not enough, usually for 4 weeks or less. Daridorexant, an orexin blocker, may be used longer. The European guideline advises **against** antihistamines, antipsychotics and herbal products for insomnia.`}],
  k: ['The hour of the night and the eyes separate most attacks.', 'RBD: make the room safe, prove it with a sleep study, follow the patient.', 'Restless legs: treat iron first, avoid dopamine agonists as the first drug.', 'CBT-I comes before any sleeping tablet.'],
  x: [{q: 'A woman of 60 takes zolpidem. Twice her family found her cooking at night, eyes open. She remembers nothing. Best step?', o: ['Stop zolpidem and make the home safe', 'Add clonazepam in the evening', 'Start levetiracetam', 'Double the zolpidem'], a: 'Stop zolpidem and make the home safe', w: 'Zolpidem is the drug best known for sleepwalking and sleep eating. After such a night it is stopped and not given again. After long daily use watch for withdrawal. Offer CBT-I.'},
      {q: 'Restless legs have been treated with ropinirole for six years. Now symptoms start at noon and reach the arms. Ferritin is 40 ng/mL. What is happening?', o: ['Augmentation, with low iron as well', 'Tolerance, so ropinirole must go up', 'A new neuropathy of arms and legs', 'The first signs of Parkinson disease'], a: 'Augmentation, with low iron as well', w: 'Earlier, stronger and spreading under a dopamine agonist. Give iron and plan a slow change to a gabapentinoid.'},
      {q: 'A man of 34 punches in his sleep. He is also sleepy by day and his knees buckle when he laughs. The best single explanation?', o: ['Narcolepsy type 1', 'Early Parkinson disease', 'Sleepwalking', 'Panic disorder'], a: 'Narcolepsy type 1', w: 'In young people RBD can be part of narcolepsy. Cataplexy gives the diagnosis.'}],
  r: [['Howell et al. Management of REM sleep behavior disorder: AASM guideline. J Clin Sleep Med 2023', 'https://doi.org/10.5664/jcsm.10424'], ['Postuma et al. Risk of dementia and parkinsonism in RBD. Brain 2019', 'https://doi.org/10.1093/brain/awz030'], ['Winkelman et al. Restless legs syndrome: AASM guideline. J Clin Sleep Med 2025', 'https://doi.org/10.5664/jcsm.11390'], ['Riemann et al. European Insomnia Guideline 2023. J Sleep Res 2023', 'https://doi.org/10.1111/jsr.14035']]}]},

{n: 'The child', d: 'Development, tone, skin, and the child who loses skills.', l: [
 {t: 'The child: late, floppy, stiff or marked', m: 14, g: ['Use milestones and red flags', 'Localise the floppy infant', 'Recognise cerebral palsy, NF1 and tuberous sclerosis'],
  s: [
   {h: 'Is this child developing normally?', v: {f: 'sl-hie', cap: 'MRI of a baby with too little oxygen at birth. C and D: the internal capsule has lost its normal signal (arrows). G and H, diffusion maps: injured motor cortex and deep grey matter.'}, p: `Ask what the child can do now, and then ask the most useful question: **has the child ever lost a skill?**

| Age | Most children can |
| 2 months | Smile back, lift the head |
| 4 months | Hold the head steady |
| 6 months | Reach, roll over |
| 9 months | Sit without support, babble |
| 12 months | Wave, say "mama" or "dada" |
| 18 months | Walk alone |

The CDC and AAP list each skill at the age when at least 75% of children have it, so that nobody has to "wait and see".

**Act now if:** no steady head at 4 months, not sitting at 9 months, not walking at 18 months, **one hand clearly preferred in the first year**, or any loss of skills.

Always test **hearing and vision**, measure the **head**, and look at the whole **skin**. In a baby born early, count from the due date.`},
   {h: 'The floppy infant: brain or below?', v: {f: 'sl-floppy', cap: 'A weak newborn hanging limp over the hand (left) and with the head falling back when pulled up (right). The cause was congenital myotonic dystrophy.'}, p: `Pull the baby gently by the hands to sitting, hold the baby under the armpits, then lay the baby over your hand.

| | Brain (central) | Nerve or muscle |
| Alert? | Often drowsy, poor contact | Bright eyes |
| Power | Moves well against gravity | Weak |
| Reflexes | Normal or brisk | Low or absent |
| Clues | Seizures, unusual face | Weak cry, belly breathing, tongue ripples |
| Think of | Lack of oxygen, Down, Prader-Willi, infection | SMA, myasthenia, myotonic dystrophy, botulism |

Most floppy infants, 60 to 80%, have a central cause. **Sepsis, low glucose and heart failure** also make a baby floppy: exclude them first.

**Weak and alert with no reflexes:** creatine kinase and the **SMN1 gene test** now. Look at the mother: can she close her eyes tightly and let go of your hand quickly?

! A floppy infant with belly breathing, a weak cry or long feeds can stop breathing. Admit, measure oxygen and carbon dioxide, and stop unsafe feeding by mouth.`, q: {q: 'A floppy baby of 4 months follows you with bright eyes, has no knee jerks, and the tongue ripples. Which test?', o: ['SMN1 gene test', 'MRI of the brain', 'Karyotype', 'EEG'], a: 'SMN1 gene test', w: 'Weak, areflexic and alert: the anterior horn cell. This is spinal muscular atrophy.'}, tool: {n: 'Try it: a bright-eyed floppy baby', d: 'Find the level, the danger and the test.', h: 'lab.html#sleep/cases/quiet'}},
   {h: 'SMA and Duchenne: now there is treatment', v: {f: 'sl-sma-neuron', cap: 'Motor neurons of the cord, same scale: control on the left, severe infant SMA on the right (arrowheads).'}, p: `**Spinal muscular atrophy.** The gene SMN1 is missing, and motor neurons die. SMN2 is a weak spare copy; more copies usually mean milder disease. Treatment: **nusinersen** into the CSF, **risdiplam** by mouth, or **one dose of gene therapy** (into a vein under 2 years; since late 2025 also into the CSF from age 2). All work best **before** weakness shows. Gene therapy can harm the liver.

**Duchenne dystrophy.** A boy who walks late, falls, climbs up his own legs to stand (**Gowers sign**) and has [[large calves::fig:sl-dmd-calf~Large but weak calves in a boy with Duchenne dystrophy.]].

- First test: **creatine kinase**, thousands. Then the dystrophin gene.
- A raised ALT or AST may come from muscle. Check CK before a liver biopsy.
- Steroids keep boys walking longer. Watch heart and lungs for life.
- Gene therapy (Elevidys) in the United States is now limited to **walking** patients from age 4, after deaths from liver failure.

More on muscle in [[Muscle disease::course.html#periph/7]].`},
   {h: 'Cerebral palsy', v: {f: 'sl-pvl', cap: 'FLAIR MRI of a baby born very early: cysts beside both ventricles (arrows), periventricular leukomalacia.'}, p: `A **permanent** disorder of movement and posture from damage to the **developing** brain that does **not progress**, although the signs can change as the child grows. About 1 in 500 births.

| Pattern | Usual cause |
| Both legs stiff (diplegia) | White matter injury in a baby born early |
| One side (hemiplegia) | Stroke before or around birth |
| All four limbs | Severe lack of oxygen, malformation |
| Writhing, dystonia | Deep grey matter: lack of oxygen, or [[bilirubin::fig:sl-kernicterus~MRI at 6 months: both globi pallidi are bright after severe newborn jaundice.]] |

It can be recognised **before 6 months**: MRI, videos of general movements and the Hammersmith examination. Early therapy uses the time when the brain learns most.

**Two in three will walk, three in four will speak, one in two has normal intelligence.** Look for pain, epilepsy, **hip displacement** (X-ray the hips regularly) and trouble with feeding and sleep. Treat stiffness with therapy, botulinum toxin, baclofen or surgery.

**Prevention:** magnesium sulphate for the mother before very early birth, cooling within 6 hours after lack of oxygen, and treatment of jaundice.`, d: `**It is not cerebral palsy if it gets worse.** Loss of skills, a normal birth history with a normal MRI, affected relatives, or symptoms that change through the day need another look. **Dopa-responsive dystonia** is worse in the evening and gets much better, for life, on a small dose of levodopa. Every child with unexplained dystonia deserves a trial.`, q: {q: 'A boy born at 28 weeks walks on his toes at age 3. Legs are stiff, hands nearly normal, no change in a year. What do you expect on MRI?', o: ['White matter loss beside the ventricles', 'Bright globus pallidus on both sides', 'A tumour of the cerebellum', 'A smooth brain surface'], a: 'White matter loss beside the ventricles', w: 'Leg fibres run closest to the ventricles, where the white matter of an early-born baby is most fragile.'}},
   {h: 'Look at the skin', v: {f: 'sl-cal-lisch', cap: 'A café-au-lait macule (left) and Lisch nodules on the iris (right, arrows): neurofibromatosis type 1.'}, p: `Skin and brain come from the same layer of the embryo. Undress every child with epilepsy or delay.

**Neurofibromatosis type 1.** Two of these are enough, or one if a parent has NF1:

- 6 or more café-au-lait macules: over 5 mm before puberty, over 15 mm after
- freckles in armpit or groin
- 2 neurofibromas or 1 plexiform one
- [[optic pathway glioma::fig:sl-nf1-glioma~MRI of a child with NF1: a mass at the optic chiasm.]]
- 2 Lisch nodules, or 2 choroidal spots
- a typical bone lesion, or the gene variant

Check vision, blood pressure, spine and school every year. A lump that grows fast or hurts may be a cancer.

**Tuberous sclerosis.** [[Ash leaf macules::fig:sl-ashleaf~A pale leaf-shaped patch on the trunk (arrow).]], [[facial angiofibromas::fig:tu-angiof~Small firm bumps on the nose and cheek.]], [[tubers and nodules::fig:sl-tsc-mri~Red arrows: tubers. Orange arrow: a nodule at the ventricle.]], heart and kidney tumours. Two major signs, one major with two minor, or the gene variant.

**Sturge-Weber.** A port-wine stain on the forehead, [[vessels on the brain::fig:sl-sws-mri~After contrast the surface of the right hemisphere is bright.]], seizures and **glaucoma**. It is not inherited.

! An infant with pale patches who bends forward in clusters has **infantile spasms** until an EEG shows otherwise. EEG within a day or two. See [[epilepsy syndromes::course.html#epi/13]].`},
   {h: 'The seizure with fever', v: {f: 'sl-ashleaf', cap: 'A pale leaf-shaped patch on the trunk (arrow) in tuberous sclerosis. Look at the skin after every first seizure, with or without fever.'}, p: `**Simple febrile seizure:** age 6 months to 5 years, whole body, **under 15 minutes**, once in 24 hours, and the child soon wakes up normal. Between 2 and 5% of children have one.

**Complex:** longer, one-sided, or repeated in 24 hours. Look harder.

**The only urgent question is meningitis.**

- Neck stiffness, bulging fontanelle, a rash that does not fade, drowsiness: call a senior, give antibiotics without delay and do a lumbar puncture when it is safe. See [[meningitis at the bedside::course.html#infect/2]].
- Age 6 to 12 months with missing Hib or pneumococcal vaccines, or on antibiotics: consider lumbar puncture even if the baby looks well.

A simple febrile seizure needs **no** EEG, scan or routine blood tests.

**Tell the parents:** about a third have another one; later epilepsy is about 2%. Medicine for fever does not prevent seizures. Lay the child on the side, time it, and call for help at 5 minutes.`}],
  k: ['Has the child ever lost a skill? Ask it every time.', 'Bright eyes, weak body, no reflexes: SMA until excluded.', 'Cerebral palsy does not progress. If it does, look again.', 'Undress the child and look at the skin.', 'Fever and seizure: exclude meningitis, then reassure.'],
  x: [{q: 'A girl of 10 months always reaches with her left hand and keeps the right fist closed. Birth was normal. Best step?', o: ['Look for hemiplegia and do an MRI', 'Reassure: she is left-handed', 'Review her at the age of two years', 'Take an X-ray of the right arm'], a: 'Look for hemiplegia and do an MRI', w: 'A clear hand preference in the first year is a warning. Start therapy early. Half of children with cerebral palsy had no known problem at birth.'},
      {q: 'A boy of 4 has ALT 240 and AST 210 with a normal bilirubin. He walked at 19 months and is slow on stairs. Next test?', o: ['Creatine kinase', 'Liver biopsy', 'Hepatitis serology only', 'Ultrasound of the liver'], a: 'Creatine kinase', w: 'ALT and AST are also muscle enzymes. Late walking and trouble on stairs suggest Duchenne dystrophy.'},
      {q: 'A baby of 6 months has clusters of sudden bending on waking and three pale patches. What now?', o: ['EEG urgently and specialist today', 'Treat for reflux and review', 'Skin cream for the patches', 'Wait for the next vaccine visit'], a: 'EEG urgently and specialist today', w: 'Infantile spasms in tuberous sclerosis. Every week of delay costs development. Vigabatrin is the usual first drug in this disease.'}],
  r: [['Novak et al. Early diagnosis and early intervention in cerebral palsy. JAMA Pediatr 2017', 'https://doi.org/10.1001/jamapediatrics.2017.1689'], ['Legius et al. Revised criteria for NF1. Genet Med 2021', 'https://doi.org/10.1038/s41436-021-01170-5'], ['Northrup et al. Updated TSC criteria. Pediatr Neurol 2021', 'https://doi.org/10.1016/j.pediatrneurol.2021.07.011'], ['AAP. The child with a simple febrile seizure. Pediatrics 2011', 'https://doi.org/10.1542/peds.2010-3318']]},

 {t: 'The child: headache, ataxia, lost skills, spine and water', m: 13, g: ['Find the dangerous headache and ataxia', 'Work up a child who loses skills', 'Recognise a blocked shunt and a tethered cord'],
  s: [
   {h: 'Headache in a child', v: {f: 'sl-medullo', cap: 'Boy of 5 with morning headache and falls. MRI from the side: a mass fills the posterior fossa and blocks the fourth ventricle.'}, p: `Most are migraine or part of an infection. In children migraine can be **short** (2 hours), on **both sides**, with a pale face and vomiting. Young children show it by lying down in the dark. Recurrent belly pain or vomiting can be its earlier form.

**Danger signs**

- abnormal examination: gait, eyes, reflexes, **swollen discs**
- vomiting that repeats, above all in the morning
- growing headache over weeks, or a change in school work or behaviour
- head tilt, new squint, large head, slow growth or early puberty
- age under about 4, or a child with a shunt or cancer

Of 2051 children who came to one emergency room with headache, 7 had a life-threatening cause; an **abnormal examination** and **vomiting** were what set them apart. Night waking alone did not.

**Treat migraine:** ibuprofen early, a triptan for teenagers, regular sleep, meals and water. In the largest trial of prevention, amitriptyline and topiramate were no better than placebo (61% improved on placebo). Start with habits and cognitive behavioural therapy. Do not give valproate to a girl who could become pregnant.`, q: {q: 'Which child with headache needs a scan today?', o: ['Vomits each morning and has begun to fall', 'Pain with fever and a sore throat', 'Pain on both sides for 2 hours, then well', 'Pain after long screen time'], a: 'Vomits each morning and has begun to fall', w: 'Raised pressure and ataxia: a posterior fossa mass until excluded.'}},
   {h: 'The child who suddenly cannot walk straight', v: {f: 'sl-chiari1', cap: 'Boy of 10. a: cerebellar tonsils hang below the skull opening (arrow). b: large ventricles. The clue was swollen discs.'}, p: `In a review of 1167 children with **acute ataxia** the causes were:

| Cause | Share |
| After an infection (cerebellitis) | 38% |
| Poison or drug | 14% |
| Infection or inflammation of the brain | 8% |
| Tumour | 7% |
| Neuropathy, such as Guillain-Barré | 7% |

- **After an infection:** age 2 to 5, days to weeks after chickenpox or another virus, **alert**, no fever, better within weeks. A diagnosis made when the others are excluded.
- **Poison:** ask for every medicine and product in the house, also at the grandparents' house. Antiseizure drugs, sedatives, alcohol gel. Send a toxicology screen.
- **No reflexes:** Guillain-Barré syndrome. **Jumping eyes and jerks:** opsoclonus-myoclonus, look for a **neuroblastoma**.

! Drowsy, headache, vomiting, stiff neck, one-sided signs or swollen discs: this is not simple post-infectious ataxia. Scan before any lumbar puncture.`},
   {h: 'The child who loses skills', v: {f: 'sl-ald', cap: 'X-linked adrenoleukodystrophy. C, diffusion: a bright band at the back of both hemispheres. D: the edge takes up contrast, so it is active.'}, p: `**Regression is urgent.** Some causes can be treated only while the child is still nearly well.

First ask: true loss, or slow progress? Then look for **the treatable**:

- **Epilepsy**: spasms, or seizures only in sleep. EEG with sleep.
- Low thyroid, low B12 (a breastfed baby of a vegan mother), lead.
- Raised pressure, tumour.
- Abuse, deafness, loss of vision.
- **Metabolic disease**: glucose, ammonia, lactate, amino and organic acids. Ask about cousin marriage and deaths in infancy.

**MRI sorts the rest.** [[Even bright white matter with stripes::fig:sl-mld~Metachromatic leukodystrophy: confluent white matter with dark "tigroid" stripes.]] in a toddler who stops walking: **metachromatic leukodystrophy**, the most frequent leukodystrophy in a Saudi series. White matter disease **at the back** in a school boy: **adrenoleukodystrophy**.

**Adrenoleukodystrophy** is X-linked. New "ADHD", poor vision or hearing, stiff legs and **dark skin**. Test **very long-chain fatty acids** and **cortisol with ACTH**: adrenal failure can kill first. Stem cell transplant can stop the brain disease only if given early. In the United States gene therapy is now kept for boys without a matched donor, because it has caused blood cancers.

A girl who loses hand use and speech after a normal first 6 to 18 months, and wrings her hands, may have **Rett syndrome**.`, q: {q: 'A boy of 7 fails at school, does not find things in front of him and has dark gums. Which test protects his life first?', o: ['Morning cortisol with ACTH', 'IQ test', 'Copper and caeruloplasmin', 'Hearing test'], a: 'Morning cortisol with ACTH', w: 'Adrenoleukodystrophy can present with adrenal failure. Any fever can then be fatal without hydrocortisone.'}, tool: {n: 'Try it: the good pupil who changed', d: 'He is sick today. Decide what to treat first.', h: 'lab.html#sleep/cases/dark'}},
   {h: 'Defects of the neural tube', v: {f: 'sl-mmc', cap: 'Lumbosacral myelomeningocele before repair, from behind and from the side.'}, p: `The tube closes in the **fourth week**, before many women know that they are pregnant. So **folic acid must start before**: 0.4 mg daily, and 4 to 5 mg if there was an affected child or another high risk such as valproate. About 1.2 in 1000 births in Saudi Arabia have spina bifida.

**Open: myelomeningocele.** Weak numb legs, bladder and bowel, club feet. Cover it with a sterile moist dressing, lay the baby face down, close it within the first days. It comes with [[Chiari II::fig:sl-chiari2~A: the sac at L5 and S1. B: small posterior fossa and cerebellum below the skull opening.]] and often with [[hydrocephalus::fig:sl-mmc-hydro~Very large ventricles in a baby with a large open spine defect.]]. In selected pregnancies, repair **before birth** cuts the need for a shunt but carries risks for mother and child. Use **latex-free** gloves from day one.

**Closed.** Look for a [[tuft of hair::fig:sl-hairpatch~A healed midline sac with a patch of hair. This patient had a split and tethered cord.]], a fatty lump, a deep dimple or a red mark in the midline. Beneath it the cord may be [[tethered::fig:sl-lipomyelo~The cord ends low, in fat, at a gap in the sacrum (arrow).]].

! A growing child with new leg weakness, a foot that changes shape, back pain or new wetting: MRI of the whole spine for a tethered cord.`},
   {h: 'Hydrocephalus and the shunt', v: {f: 'sl-aqueduct', cap: 'Sagittal MRI of four adults with late-onset aqueduct stenosis. Thin arrows: narrow aqueduct. Thick arrows: a web.'}, p: `**Causes:** a blocked [[aqueduct::anat.html#stem/6/Aq~Aq]], bleeding after very early birth, meningitis, tumour, myelomeningocele.

**In a baby** the skull gives way: the head crosses the lines on the chart, the fontanelle bulges, scalp veins are full, the eyes look down ("setting sun"), the baby is irritable or sleepy. **In an older child:** headache, vomiting, swollen discs, double vision, falling marks.

Ultrasound through the fontanelle, later MRI. Treatment: a **shunt** from the ventricle to the belly, or an opening in the floor of the [[third ventricle::anat.html#body/vent/vt:Third Ventricle]], best for a blocked aqueduct.

**A shunt can fail at any age.**

- **Blocked:** headache, vomiting, sleepiness, eyes that cannot look up, seizures. Sometimes only worse school work.
- **Infected:** fever, irritability, redness over the tube, belly pain. Mostly in the first months after surgery.

! A child with a shunt who is drowsy or vomits: call neurosurgery and scan **now**, and compare with old scans. Pressing the valve does not exclude a block. Slow pulse with high blood pressure means herniation.`, q: {q: 'A girl of 9 with a shunt has vomited since morning and is sleepy. No fever, no diarrhoea. CT shows ventricles "of normal size". What next?', o: ['Compare with old scans, call neurosurgery', 'Discharge: the ventricles are normal', 'Oral fluids for gastroenteritis', 'Lumbar puncture on the ward'], a: 'Compare with old scans, call neurosurgery', w: 'Her ventricles may have been small before. Stiff ventricles can hide a block. The story decides.'}},
   {h: 'A brain that did not form', v: {f: 'sl-lissenceph', cap: 'MRI on day 7 of life: smooth, thick cortex (arrows) and large ventricles (arrowheads). Lissencephaly.'}, p: `Neurons are born beside the ventricles and travel to the surface before birth. If they stop on the way, the cortex is smooth (**lissencephaly**), or grey matter lies in the wrong place. The result is delay, floppiness that turns into stiffness, and epilepsy that is hard to treat.

Offer a genetic test: the answer helps the parents with the next pregnancy. Ask about infection in pregnancy too. Cytomegalovirus causes deafness, a small head and calcium in the brain.

Small focal errors of the cortex can be invisible on a routine scan and still cause seizures. They are among the best reasons for **epilepsy surgery**.`}],
  k: ['Vomiting and an abnormal examination make headache dangerous.', 'Acute ataxia: think of poison and tumour before you call it post-viral.', 'Loss of skills is urgent; check the adrenals in a boy.', 'A sleepy or vomiting child with a shunt: neurosurgery now.', 'Folic acid starts before pregnancy.'],
  x: [{q: 'A boy of 3 staggers since this morning. He is drowsy, his pupils are normal and he has no fever. He slept at his grandmother\'s house, and she has epilepsy. Most useful question?', o: ['Which tablets are in the house?', 'Has he had chickenpox this year?', 'Does he snore or stop breathing?', 'At what age did he first crawl?'], a: 'Which tablets are in the house?', w: 'Sudden ataxia with drowsiness in a toddler: poisoning. Carbamazepine and phenytoin do this. Check levels, glucose and ECG.'},
      {q: 'A girl of 11 with a hairy patch on the lower back begins to wet the bed again and one foot turns in. What is the likely cause?', o: ['A tethered cord', 'Stress at school', 'Guillain-Barré syndrome', 'Multiple sclerosis'], a: 'A tethered cord', w: 'Growth stretches a cord that is fixed at its end. Untethering can stop the loss.'},
      {q: 'A baby of 5 months: head circumference rose from the 50th to above the 97th centile in two months. He is irritable. First test?', o: ['Cranial ultrasound', 'Sleep-deprived EEG', 'X-ray of the skull', 'Lumbar puncture'], a: 'Cranial ultrasound', w: 'Through the open fontanelle it is fast, safe and needs no sedation. Large ventricles mean neurosurgery.'}],
  r: [['Conti et al. Red flags in children with headache. Children 2023', 'https://doi.org/10.3390/children10020366'], ['Jones et al. Causes of acute ataxia in children: 1167 subjects. J Child Neurol 2026', 'https://doi.org/10.1177/08830738251396192'], ['Engelen et al. Adrenoleukodystrophy: international recommendations. Neurology 2022', 'https://doi.org/10.1212/wnl.0000000000201374'], ['Kahle et al. Hydrocephalus in children. Lancet 2016', 'https://doi.org/10.1016/s0140-6736(15)60694-8']]}]},

{n: 'Functional disorders', d: 'Common, real, and diagnosed by positive signs.', l: [
 {t: 'Functional neurological disorder', m: 13, g: ['Find positive signs of functional weakness, tremor and seizures', 'Explain the diagnosis so that the patient understands', 'Plan treatment and avoid harm'],
  s: [
   {h: 'What it is', v: {f: 'sl-fnd-fmri', cap: 'Group result from an fMRI study: areas that respond when people lose control over a movement they see. This network works differently in functional movement disorder. It is not a test for one patient.'}, p: `In **functional neurological disorder** (FND) the network does not work properly although its parts are not destroyed. A useful picture: the hardware is intact, the software has a problem. Attention plays a large part. When the patient tries hard, the movement gets worse; when attention goes elsewhere, it returns.

- It is **common**: of 3781 new patients in Scottish neurology clinics, 16% had functional or psychological symptoms, second only to headache.
- It is **real and involuntary**. It is not faking.
- It can be as disabling as other brain diseases.
- **Stress is not needed for the diagnosis.** Many patients have had trauma or a hard time; many have not. An injury, an illness, a migraine or a faint is often the start.
- It can occur **together with** epilepsy, MS or stroke.

It was called hysteria, conversion or psychogenic. Avoid these words with patients.`},
   {h: 'Weakness: show that the strength is there', v: {f: 'sl-hoover', cap: 'Hoover sign. The star marks the weak leg. In B she lifts the good leg, and the weak leg now presses down.'}, p: `1. **Hoover sign.** Ask the patient to press the weak heel down: weak. Then ask to lift the **other** leg against your hand: now you feel the weak heel press down.
2. **[[Hip abductor sign::fig:sl-hipabductor~The star marks the weak leg. It pushes outwards on its own when the good leg does.]]:** the same idea sideways.
3. **[[Finger abduction::fig:sl-fingerabd~D: the fingers of the weak hand (star) spread while the good hand pushes.]]:** the weak fingers spread while the good hand works hard.
4. **[[Drift without pronation::fig:sl-armdrift~B: drift with turning inwards, as in stroke. C: drift without turning.]]:** the arm sinks but does not turn inwards.
5. **Gait:** the leg is dragged behind like a sack, with the foot turned.

**How sure are they?** Specificity is high, but studies are small and examiners often knew the diagnosis. "Giving way" is weak evidence, because pain does it too. About **1 in 5** people with weakness from another cause also show at least one positive sign. So look for several signs that agree, and still look for a second disease.

! Sudden weakness is a stroke call first, for everyone. Look for functional signs while the scan is being arranged, not in place of it.`, q: {q: 'The left leg is weak. The patient lifts the right leg, and you feel the left heel press down hard. This means', o: ['Left hip extension is intact', 'The right leg is weak too', 'A lesion in the left hemisphere', 'The patient is pretending'], a: 'Left hip extension is intact', w: 'Hoover sign: the pathway works when attention is elsewhere. It says nothing about intent.'}, tool: {n: 'Try it: functional signs', d: 'Real photographs and recordings of eight signs.', h: 'lab.html#sleep/pics/hoover'}},
   {h: 'Tremor and dystonia', v: {f: 'sl-entrain', cap: 'Muscle recording. The right wrist has a tremor. When the left wrist moves in its own rhythm (arrows), the tremor changes to follow it.'}, p: `**Functional tremor**

- **Entrainment:** ask the patient to tap with the good hand at your speed. The tremor takes over that speed, stops, or the tapping fails.
- **Distraction:** the tremor [[fades during sums::fig:sl-distract~The tremor stops when a mental task starts (arrow).]]. Parkinson tremor grows.
- It changes in speed and direction, and often began suddenly.

**Functional dystonia:** a [[fixed posture::fig:sl-fixedfoot~Three functional foot postures in two patients.]] from the start, often a clenched hand or a turned foot after a small injury. Other dystonia is mobile at first and changes with the task.

**Do not put it in a cast or a splint.** Immobilisation can start or fix it.

Other tremors are in [[Tremor and dystonia::course.html#move/5]].`, q: {q: 'You ask a man with a shaking right hand to copy your slow tapping with his left. The right hand slows to the same beat. This is', o: ['Entrainment', 'Parkinson rest tremor', 'Dysmetria', 'Clonus'], a: 'Entrainment', w: 'A positive sign of functional tremor. A Parkinson tremor keeps its own speed.'}},
   {h: 'Functional (dissociative) seizures', v: {eeg: 'closed', t: 0, win: 10, cap: 'A normal EEG with alpha: eyes closed, awake. A rhythm like this during an attack with no response points to a functional seizure.'}, p: `| Points to functional | Points to epilepsy |
| **Eyes closed** | Eyes open |
| Long, comes in waves | 1 to 2 minutes |
| Limbs out of step, head side to side | Stiff, then jerks that slow down |
| Crying in or after the attack | Blue face, side of tongue bitten |
| Remembers parts | No memory, long confusion |

Closed eyes raise the odds most (about 40 times in a 2022 analysis). No single sign is enough. Bladder accidents and injuries do **not** separate them.

**Proof:** a typical attack on **video EEG** without epileptic activity. A phone video helps. A normal EEG between attacks proves nothing. Some patients have both kinds; ask for a description of every type.

! Prolonged functional seizures are often treated as status, and patients have been ventilated. If the eyes are closed and resist opening, oxygen is normal and movements wax and wane, call a senior before the next sedative. If you are not sure, treat as [[status::course.html#epi/15]].`},
   {h: 'Explain it well', v: {f: 'sl-hipabductor', cap: 'Hip abductor sign. Let the patient see and feel that the leg pushes when attention is elsewhere.'}, p: `A good explanation is the first treatment. Take the patient's fear seriously, sit down, and:

1. **Name it.** "You have functional neurological disorder. Your leg is weak because of functional weakness."
2. **Say what it is.** "The brain has trouble sending the signal. The nerves are not damaged."
3. **Show the sign.** "Watch: when you lift this leg, the other one pushes. So the strength is there."
4. **Say that it is real, common and can improve.**
5. **Say what it is not**, and why you are sure.
6. **Give a plan** and a next visit. Offer written or online information, such as neurosymptoms.org.

**Avoid:** "All tests are normal." "It is only stress." "Nothing is wrong." Talk about stress later, if the patient finds it useful.

In families who speak of possession or the evil eye, stay respectful, explain the brain's part and keep the door open. Religious support and medical treatment can go together.`, tool: {n: 'Try it: a leg that forgot', d: 'From the emergency room to the explanation.', h: 'lab.html#sleep/cases/nurse'}},
   {h: 'Treat, and do no harm', v: {f: 'sl-distract', cap: 'The tremor stops when attention moves to a mental task (arrow). Physiotherapy uses the same effect.'}, p: `- **Physiotherapy** made for FND: train automatic movement and shift attention away from the limb. In the largest trial (355 people) physical function on a questionnaire was no better after a year than with usual physiotherapy, though more people felt improved.
- **Talking therapy** for functional seizures. In the CODES trial (368 people) CBT did not significantly cut the monthly number of seizures, but people had longer free periods and better daily function.
- **Treat what travels with it:** migraine, pain, poor sleep, depression, anxiety.
- **Stop** drugs that do not help, such as antiseizure drugs given only for functional seizures. Reduce them slowly and with the neurologist.
- **Avoid** repeated scans, opioids, unneeded wheelchairs and splints.
- **Driving and work:** follow local rules, as for other blackouts.

Say openly that not everyone recovers. Short illness and a trusted diagnosis go with a better outcome. Look again if new signs appear: since 1970 about 4% of these diagnoses have turned out to be another disease.`}],
  k: ['FND is a positive diagnosis, not what is left when tests are normal.', 'Look for several signs that agree, and for a second disease.', 'Eyes closed during a long attack: think functional.', 'Show the sign, name it, plan it, see the patient again.'],
  x: [{q: 'A woman of 40 with known epilepsy has new attacks: eyes shut, side-to-side head movements, 15 minutes, crying at the end. Her drug levels are good. Best step?', o: ['Video EEG of the new attacks', 'Double the antiseizure drug', 'Stop all her drugs today', 'MRI, then no follow-up'], a: 'Video EEG of the new attacks', w: 'She may have both kinds. Recording the new type avoids more drugs, and stopping her drugs would be dangerous.'},
      {q: 'A man has a positive Hoover sign on the left, and also an extensor left plantar and brisk left reflexes. What do you conclude?', o: ['Look for a structural cause as well', 'Functional weakness explains it all', 'He is exaggerating', 'The Hoover sign was done wrongly'], a: 'Look for a structural cause as well', w: 'An extensor plantar is not a functional sign. Functional signs can sit on top of another disease, so image the brain and cord.'},
      {q: 'Which sentence helps the patient most?', o: ['"This sign shows that your leg can work."', '"Your scan is normal, so do not worry."', '"This comes from your marriage."', '"There is nothing neurological here."'], a: '"This sign shows that your leg can work."', w: 'It gives a positive reason for the diagnosis and shows that it can get better.'}],
  r: [['Hallett et al. Functional neurological disorder. Lancet Neurol 2022', 'https://doi.org/10.1016/s1474-4422(21)00422-1'], ['Dolbow et al. Assessing functional motor weakness. J Neurol 2025', 'https://doi.org/10.1007/s00415-025-13139-4'], ['Stone. The neurological assessment as treatment. Pract Neurol 2016', 'https://doi.org/10.1136/practneurol-2015-001241'], ['Goldstein et al. CBT for dissociative seizures (CODES). Lancet Psychiatry 2020', 'https://doi.org/10.1016/s2215-0366(20)30128-0']]}]}
]};
