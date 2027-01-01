/* Course: Consciousness. Six units, added one at a time. Theories are contested: say who claims what. */
(window.COURSES = window.COURSES || {}).consc = {n: 'Consciousness', short: 'Consciousness', lead: 'From the nuclei that keep you awake to the theories that try to explain experience, with real recordings and maps.',
note: 'Nobody yet knows how the brain makes experience. Each lecture says what is solid, what is likely and what is only a claim. An AI wrote this course from papers; no neurologist has reviewed it.',
units: []};
window.COURSES.consc.units.push(
{n: 'Brain networks', d: 'What keeps the brain on, and how its parts talk.', l: [
{t: 'Arousal systems: what keeps you awake', m: 12, g: ['Name the arousal nuclei and their transmitters', 'Say which of them causes coma when it is damaged', 'Explain sleepiness from antihistamines and dexmedetomidine'],
 s: [
  {h: 'Awake is made, not given', v: {lab: 'consc/maps/nat', s: 7, cap: 'Where the noradrenaline transporter sits, average of 77 healthy people. The hot spot at the back of the upper pons is the region of the locus coeruleus.'}, p: `A cortex left alone does not stay awake. Small groups of cells in the brainstem, the hypothalamus and the basal forebrain have to switch it on, second by second. Together they are the **ascending arousal system**.

The idea is from 1949: Moruzzi and Magoun stimulated the core of the brainstem in sleeping cats, and the EEG changed to a waking pattern.

The short version is in [[Sleep, arousal and consciousness::course.html#anat/21]]. Here we look at each part, and at which one you cannot live awake without.`},
  {h: 'Six chemicals, six small places', v: {lab: 'consc/maps/sert', s: 11, v: 1, cap: 'Serotonin transporter from the side, average of 100 people. The bright midline of the upper brainstem is the raphe.'}, p: `| Transmitter | Made in | Awake, N3, REM |
| [[Noradrenaline::lab.html#consc/maps/nat]] | Locus coeruleus, pons | High, low, silent |
| [[Serotonin::lab.html#consc/maps/sert]] | Raphe nuclei | High, low, silent |
| [[Histamine::lab.html#consc/maps/h3]] | Tuberomammillary nucleus | High, low, silent |
| [[Dopamine::lab.html#consc/maps/d2]] | Midbrain | Motivated waking |
| Orexin | Lateral hypothalamus | High, low, low |
| [[Acetylcholine::lab.html#consc/maps/vacht]] | Pons, basal forebrain | High, low, **high** |

Look at the last column. In REM sleep acetylcholine is high while the noradrenaline, serotonin and histamine cells are silent. So the cortex can be **switched on inside** while the person is cut off from the world.

Glutamate and GABA cells sit in the same places and may matter more than all six.`, q: {q: 'In which state is the cortex driven by acetylcholine while noradrenaline cells are silent?', o: ['REM sleep', 'Deep sleep (N3)', 'Quiet waking', 'Stage N1'], a: 'REM sleep', w: 'Acetylcholine cells of the pons fire in REM and in waking. Noradrenaline, serotonin and histamine cells fire in waking and are silent in REM.'}},
  {h: 'Which part is essential?', v: {bs: [10, ['LC', 'DR', 'LDTg', 'PTg', 'ml']]}, p: `Destroying any **one** of the six chemical systems does not cause coma. So what does?

- **In rats**, large lesions of the thalamus changed the EEG and waking little. Lesions of the **basal forebrain**, or of the **parabrachial** region in the upper pons that drives it, left the animals unresponsive.
- **In people**, 12 brainstem lesions that caused coma were compared with 24 that did not. The difference was one small area: the **upper, back, outer part of the pontine tegmentum**, close to the parabrachial nucleus.

The cells there use mostly **glutamate**. The chemical systems of the table fine-tune waking; this glutamate route seems to hold it up.`, d: `The human study is small, and lesions are never neat. It also found that the coma spot is linked, in the resting activity of healthy people, to two cortical areas: the front of the insula and the anterior cingulate. In patients with disorders of consciousness the link between these two areas was weakened. That is a correlation, not proof that they "make" consciousness.`, q: {q: 'A small bleed causes coma at once. Where is it most likely?', o: ['Upper back part of the pons', 'Front (base) of the pons only', 'Medulla, on one side', 'One side of the cerebellum'], a: 'Upper back part of the pons', w: 'The arousal route runs in the tegmentum, the back part of the upper pons and midbrain. A lesion of the base of the pons alone causes the locked-in state: paralysed and awake.'}},
  {h: 'The switch: orexin and the sleep cells', v: {g: 'deep'}, p: `The arousal nuclei and the sleep-active cells of the **preoptic area** (front of the hypothalamus) inhibit each other. Such a circuit acts like a seesaw: it likes to be fully on one side, so we are awake or asleep and rarely in between.

**Orexin** presses on the waking side and keeps the seesaw still. Without orexin cells it tips too easily. That is [[narcolepsy::course.html#sleep/2]]: sleep breaks into waking, and the paralysis of REM breaks into laughter.

! Bilateral damage to the posterior hypothalamus causes deep sleepiness. Think of it in encephalitis, in a tumour near the third ventricle and in Wernicke disease.`},
  {h: 'Drugs that use the map', v: {lab: 'consc/maps/h3', s: 12, cap: 'Histamine H3 receptors, average of 8 people. Histamine reaches nearly the whole cortex from one tiny nucleus.'}, p: `| Drug | Acts on | Result |
| Old antihistamines | Block histamine H1 | Sleepy |
| Dexmedetomidine | Calms the locus coeruleus | Sleep-like, can be woken |
| Orexin blockers (daridorexant) | Block orexin | Help with insomnia |
| Modafinil | Raises dopamine | More awake |
| Atropine in high dose | Blocks acetylcholine | Delirium |
| Propofol | Strengthens GABA-A everywhere | Unconscious |

Two lessons. **Sleepy** and **confused** are different: blocking histamine makes you sleepy, blocking acetylcholine makes you confused. And a person under dexmedetomidine can be woken by voice, a person under enough propofol cannot.`, tool: {n: 'Try it: name the system', d: 'Look at eight real receptor maps and say which chemical system each one shows.', h: 'lab.html#consc/maps/test'}, q: {q: 'An old woman takes three drugs that block acetylcholine. What do you expect first?', o: ['Delirium', 'Deep coma', 'Cataplexy', 'Insomnia only'], a: 'Delirium', w: 'Acetylcholine supports attention and clear content. Loss of it gives confusion with visions, especially in old age.'}}],
 k: ['Arousal is produced by small nuclei in the upper brainstem, hypothalamus and basal forebrain.', 'The route you cannot lose runs through the upper back part of the pons to the basal forebrain and mostly uses glutamate.', 'In REM sleep acetylcholine is high and the other amines are silent: a switched-on cortex in an unreachable person.', 'Orexin keeps the sleep-wake switch stable.'],
 x: [{q: 'A man has a lesion of the base of the pons. He cannot move or speak, but he looks up when asked. Why is he awake?', o: ['The tegmentum is spared', 'The cortex needs no brainstem', 'Orexin replaces the pons', 'Only one side is damaged'], a: 'The tegmentum is spared', w: 'The motor tracts run in the base, the arousal system in the tegmentum behind it. This is the locked-in state.'},
  {q: 'Dexmedetomidine differs from propofol because the patient', o: ['can be woken by voice', 'cannot be woken at all', 'always dreams vividly', 'loses all reflexes first'], a: 'can be woken by voice', w: 'It calms the locus coeruleus, one natural step of falling asleep, and leaves the cortex able to respond.'},
  {q: 'Why did large thalamic lesions in rats not cause coma?', o: ['A route through the basal forebrain remains', 'Rats have no arousal system', 'The thalamus only carries pain', 'The lesions hit the cortex instead'], a: 'A route through the basal forebrain remains', w: 'The brainstem reaches the cortex by two ways: through the thalamus and through the hypothalamus and basal forebrain. The second seems to be more important for waking.'}],
 r: [['Fischer et al. A human brain network derived from coma-causing brainstem lesions. Neurology 2016', 'https://doi.org/10.1212/WNL.0000000000003404'], ['Fuller et al. Reassessment of the structural basis of the ascending arousal system. J Comp Neurol 2011', 'https://doi.org/10.1002/cne.22559'], ['Scammell et al. Neural circuitry of wakefulness and sleep. Neuron 2017', 'https://doi.org/10.1016/j.neuron.2017.01.014'], ['Hansen et al. Receptor maps of the human brain. Nat Neurosci 2022', 'https://doi.org/10.1038/s41593-022-01186-3']]},

{t: 'Thalamus and cortex: a loop, not a relay', m: 12, g: ['Explain first-order and higher-order nuclei', 'Describe what happens when the central thalamus is stimulated or damaged', 'Judge the claim that the thalamus is the gate of consciousness'],
 s: [
  {h: 'Two kinds of thalamic nucleus', v: {g: 'deep'}, p: `You learned the thalamus as a relay: eye to lateral geniculate to visual cortex. That is only half of it.

- **First-order** nuclei bring news from outside: lateral geniculate (sight), medial geniculate (hearing), ventral posterior (touch).
- **Higher-order** nuclei get their main input **from the cortex itself** and send it on to other cortex. The **pulvinar** and the **mediodorsal** nucleus are the largest.

By volume most of the human thalamus is higher-order. So it is less a door to the cortex than a meeting point **inside** it.

The basics are in [[Thalamus, hypothalamus and limbic system::course.html#anat/9]].`},
  {h: 'The central nuclei', v: {f: 'dm-percheron', cap: 'Damage on both sides of the inner thalamus from one blocked artery. The patient can be sleepy, forgetful and unable to look up or down.'}, p: `In the middle of the thalamus lie the **intralaminar** nuclei, among them the **central lateral** and the centromedian-parafascicular nucleus. They receive input from the brainstem arousal system and project widely to the cortex and very strongly to the **striatum**.

One artery (the artery of **Percheron**) sometimes supplies the inner thalamus on both sides. When it blocks, the patient becomes suddenly sleepy, with poor memory and a vertical gaze palsy. The CT is often normal.

But is it the thalamus that causes the coma? In a study of thalamic strokes, **all patients with coma or stupor also had damage in the midbrain or pons**. Strokes of the thalamus alone did not cause it.

! Sudden sleepiness plus trouble looking up or down: ask for an MRI with diffusion, and do not be reassured by a normal CT.`, q: {q: 'A man is suddenly sleepy and cannot look down. The CT is normal. What is the best next test?', o: ['MRI with diffusion and CT angiography', 'Repeat CT after one week', 'Lumbar puncture first', 'Nerve conduction study'], a: 'MRI with diffusion and CT angiography', w: 'Think of a stroke of both inner thalami and the midbrain, from a Percheron artery or from the top of the basilar artery. The second needs treatment at once.'}},
  {h: 'Turning the thalamus on', v: {lab: 'consc/maps/nmda', s: 12, cap: 'NMDA receptors in use, average of 29 people. Thalamus and cortex light up together: both ends of the loop use glutamate.'}, p: `**In monkeys.** Under steady anaesthesia, stimulating the **central lateral** nucleus at 50 per second made the animals open their eyes, move and react. When the current stopped, they sank back. Activity in the **deep layers** of the cortex changed together with the state.

**In people.**
- 2007: one man, minimally conscious for **6 years** after an injury, spoke and ate better in the periods when his central thalamus was stimulated.
- 2023: **5 people** with lasting problems of attention after an injury improved by 15 to 55% on a test of mental speed and control. These people were fully conscious before.

This is promising and early. Five patients are not a treatment.`, d: `Stimulation can also do the opposite. Slow stimulation of some thalamic targets in animals brings on staring and sleep-like waves, like an absence seizure. So "the thalamus wakes you up" is too simple: the place, the speed and the strength of the current all matter.`, q: {q: 'What does the monkey experiment show best?', o: ['The central thalamus can change the level of consciousness', 'The cortex is not needed', 'Consciousness sits in one nucleus', 'Anaesthetics act only on the thalamus'], a: 'The central thalamus can change the level of consciousness', w: 'Switching a part on and seeing the state change shows that it has influence. It does not show that experience is located there.'}},
  {h: 'Gate of what you see?', v: {lab: 'consc/maps/nets', s: 11, v: 1, cap: 'The seven cortical networks from the side. The front part of the control network (orange) is one end of the thalamus to frontal loop.'}, p: `In 2025 doctors in China recorded from electrodes inside the thalamus and the frontal cortex of **five patients**, placed for the treatment of headache. The patients watched a pattern so faint that they saw it only on some trials.

When they **saw** it, the intralaminar and medial nuclei became active **before** the frontal cortex and led its rhythm. When they missed it, this was weaker.

What we may say:
- The central thalamus takes part in single moments of seeing, not only in being awake.
- This is a **correlation in five patients**. They had chronic pain, and the task involved a report with the eyes.

The next study may change the picture. Keep the question open until we reach the theories.`},
  {h: 'Two modes of firing', v: {eeg: 's2', t: 0, win: 20, cap: 'Light sleep in a healthy adult. The marked spindle at 13 per second is made in the thalamus; the K-complex is mainly cortical.'}, p: `Thalamic cells have two ways to fire.

| Mode | Cell | State |
| **Tonic** | One spike after another, follows the input | Awake |
| **Burst** | Short salvos, then silence | Sleep, absence seizures |

Acetylcholine and noradrenaline push the cells into the tonic mode. When these fall, cells rest at a lower voltage and burst. The thin sheet around the thalamus, the **reticular nucleus**, paces the bursts: that gives the **sleep spindle**.

In burst mode news from outside is not passed on faithfully. This is part of the reason why the sleeping cortex is hard to reach, and the same machinery runs the [[spike and wave::eeg:g3]] of an absence.`, q: {q: 'Where are sleep spindles paced?', o: ['Reticular nucleus of the thalamus', 'Locus coeruleus', 'Hippocampus', 'Lateral geniculate nucleus'], a: 'Reticular nucleus of the thalamus', w: 'Its GABA cells inhibit the relay cells, which answer with bursts. The loop swings about 11 to 16 times a second.'}}],
 k: ['Most of the human thalamus links cortex with cortex; only a part is a relay from the senses.', 'Pure thalamic strokes rarely cause coma. When there is coma, look for damage in the midbrain or pons.', 'Stimulating the central thalamus can raise responsiveness in monkeys and, in very small studies, in people.', 'That a region can change consciousness does not prove that consciousness is made there.'],
 x: [{q: 'Which nucleus is higher-order?', o: ['Pulvinar', 'Lateral geniculate', 'Medial geniculate', 'Ventral posterior'], a: 'Pulvinar', w: 'Its main driving input comes from the cortex. The other three carry sight, hearing and touch from outside.'},
  {q: 'A paper reports that five patients improved after thalamic stimulation. What limits the claim most?', o: ['Very few patients', 'It used electricity', 'They had an injury', 'The thalamus is deep'], a: 'Very few patients', w: 'Small early studies test safety and feasibility. Effects often shrink in larger controlled trials.'},
  {q: 'Why is a sleeping person hard to reach by sound, although the ear works?', o: ['Thalamic cells burst instead of relaying', 'The auditory nerve stops firing', 'The cortex has no blood flow', 'The eardrum relaxes'], a: 'Thalamic cells burst instead of relaying', w: 'The ear and nerve keep working. Thalamus and cortex are in another mode, so the signal is not passed on and spread as in waking.'}],
 r: [['Sherman. Thalamus plays a central role in ongoing cortical functioning. Nat Neurosci 2016', 'https://doi.org/10.1038/nn.4269'], ['Redinbaugh et al. Thalamus modulates consciousness via layer-specific control of cortex. Neuron 2020', 'https://doi.org/10.1016/j.neuron.2020.01.005'], ['Thalamic strokes and impaired arousal (lesion mapping), 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6344294'], ['Schiff et al. Behavioural improvements with thalamic stimulation. Nature 2007', 'https://doi.org/10.1038/nature06041'], ['Schiff et al. Thalamic stimulation in traumatic brain injury, phase 1. Nat Med 2023', 'https://doi.org/10.1038/s41591-023-02638-4'], ['Fang et al. High-order thalamic nuclei and conscious perception. Science 2025', 'https://doi.org/10.1126/science.adr3675']]},

{t: 'Brain rhythms: what they are and what they are not', m: 12, g: ['Say how a rhythm arises and why slow waves are large', 'Link each band to its state', 'Separate a true rhythm from the background slope'],
 s: [
  {h: 'Why cells fire together', v: {eeg: 'closed', t: 0, win: 8, cap: 'Healthy adult, eyes closed. The alpha rhythm in the rows that end in O1 and O2 is thousands of cells changing together.'}, p: `One nerve cell cannot be seen from the scalp. You see a wave only when very many cortical cells change their voltage **at the same time**.

Two things make cells swing together:
- **Loops**: excitation calls up inhibition, inhibition wears off, excitation returns.
- **Pacemakers**: some cells, above all in the thalamus, like to fire in rhythm.

A rule of thumb: **slow waves are large and wide, fast waves are small and local**. Slow swings give distant areas time to join in. Fast ones are over before they can spread.

How the EEG picks this up is in [[How an EEG works::course.html#epi/5]].`},
  {h: 'The bands', v: {eeg: 's3', t: 0, win: 12, cap: 'Deep sleep. Large delta waves, about one a second, over the whole head.'}, p: `| Band, Hz | Typical state | Thought to do |
| Delta, under 4 | Deep sleep, coma | Cells fall silent together |
| Theta, 4 to 8 | Drowsy; memory tasks | Order items in time |
| Alpha, 8 to 13 | Awake, eyes closed | Hold back what is not needed |
| Beta, 13 to 30 | Alert, holding still | Keep the present state |
| Gamma, over 30 | Local processing | Work inside one area |

Only the first two columns are solid. The last column is a set of **good ideas with partial support**.

The bands are habits, not laws of nature. Seven per second and nine per second are not two different things because a border runs between them.`, q: {q: 'Alpha grows over the right side of the head when you attend to something on the right. What is the usual reading?', o: ['That side is being held back', 'That side works hardest', 'That side is asleep', 'The electrodes are loose'], a: 'That side is being held back', w: 'The right hemisphere serves the left side of space, which you ignore now. Alpha is thought to mark inhibition of areas that are not needed.'}},
  {h: 'The slow wave: on and off', v: {lab: 'consc/maps/gaba', s: 12, cap: 'GABA-A receptors, average of 16 people. Inhibition is present everywhere in the cortex.'}, p: `In deep sleep cortical cells switch between an **up state**, in which they fire as in waking, and a **down state**, in which nearly all are silent for a fraction of a second. On the scalp this is the slow wave.

Why does this matter for consciousness? During the down state a signal from one area finds the next area silent, so a chain of causes breaks off. This may be why a cortex full of active cells can be without experience. It is one of the best candidate mechanisms for loss of consciousness in deep sleep, and we meet it again in anaesthesia and after brain injury.`, d: `Slow waves need not fill the whole brain. In the awake, very tired brain single areas can slip into a brief off-period, and then a mistake happens. Around a stroke the same local slow waves appear. So "asleep" can be a local state.`},
  {h: 'The slope under the peaks', v: {f: 'cs-night', cap: 'One real night, recorded at the top of the head. Above: the sleep stage. Below: power at each speed; bright is strong. The band near 13 is spindles.'}, p: `Draw the power of an EEG at every speed and you get two things on top of each other:

- a **slope** that falls from slow to fast. This is always there, also without any rhythm;
- **bumps** on the slope. Only a bump is a rhythm.

If you ignore the slope, you make mistakes. "More delta and less beta" can mean that two rhythms changed, or only that the slope became **steeper**.

The slope carries information itself. It is steeper in deep sleep and under propofol than in waking, and steep in REM too, although REM looks awake on the page. In one study it told waking from all three.`, tool: {n: 'Try it: find the peak and the slope', d: 'Compare eyes closed with eyes open, then deep sleep with REM.', h: 'lab.html#consc/waves/closed'}, q: {q: 'A spectrum falls smoothly, with no bump at all. What is right?', o: ['There is no clear rhythm in it', 'It shows a strong alpha rhythm', 'The recording failed', 'The person must be in coma'], a: 'There is no clear rhythm in it', w: 'Every EEG has power in every band. A rhythm is a bump above the slope, not just a number in a band.'}},
  {h: 'Gamma and binding: a warning', v: {eeg: 'mus', t: 4, win: 8, cap: 'Muscle and movement in a healthy adult. The dense fast fuzz is muscle, and it lies in the same range as gamma.'}, p: `In 1990 Crick and Koch proposed that cells firing together near **40 per second** bind colour, shape and sound into one experience. It was a brave idea that started the modern field.

What came after:
- Gamma is stronger for some seen pictures, but also appears **without awareness**, and under some anaesthetics.
- Scalp gamma is easily faked by **muscle** and by tiny eye movements.
- Crick and Koch themselves later gave up the strong claim.

! A "40 Hz sign of consciousness" on a scalp EEG should make you ask one question first: how was muscle excluded?`, q: {q: 'A scalp study finds more gamma when people see a face. What is the first worry?', o: ['Muscle and small eye movements', 'Too much alpha', 'The skull amplifies gamma', 'Faces cannot cause rhythms'], a: 'Muscle and small eye movements', w: 'Both produce fast activity of the same size as brain gamma, and both can change with the picture.'}}],
 k: ['A rhythm on the scalp means that very many cells change together.', 'Slow waves come with silent periods that break chains of signals between areas.', 'Look for a bump above the slope before you speak of a rhythm.', 'Gamma is not a proven marker of consciousness.'],
 x: [{q: 'Why are slow waves larger on the scalp than fast ones?', o: ['More cortex joins in the same swing', 'They come from deeper nuclei', 'The skull blocks only slow waves', 'Slow cells are bigger'], a: 'More cortex joins in the same swing', w: 'The scalp sums over centimetres of cortex. Only swings shared over a wide area add up.'},
  {q: 'A paper reports "higher delta power" in a patient group. What else could it be?', o: ['A steeper background slope', 'A faster alpha rhythm', 'Less muscle tone', 'Better attention'], a: 'A steeper background slope', w: 'Band power mixes slope and rhythm. Good papers separate the two.'},
  {q: 'REM sleep and waking look alike on the page. What helps to tell them apart?', o: ['Muscle tone and the spectral slope', 'Alpha at the back only', 'Delta over the whole head', 'The heart rate alone'], a: 'Muscle tone and the spectral slope', w: 'In REM the chin is flat and the slope is steeper than in waking, although the waves are small and fast.'}],
 r: [['Buzsaki and Draguhn. Neuronal oscillations in cortical networks. Science 2004', 'https://doi.org/10.1126/science.1099745'], ['Klimesch. Alpha-band oscillations, attention and controlled access. Trends Cogn Sci 2012', 'https://doi.org/10.1016/j.tics.2012.10.007'], ['Donoghue et al. Periodic and aperiodic components. Nat Neurosci 2020', 'https://doi.org/10.1038/s41593-020-00744-x'], ['Lendner et al. An electrophysiological marker of arousal level in humans. eLife 2020', 'https://doi.org/10.7554/eLife.55092']]},

{t: 'Plasticity and large networks', m: 12, g: ['Explain how a synapse becomes stronger', 'Name the seven cortical networks', 'Say what the default mode network does and does not tell us'],
 s: [
  {h: 'Cells that fire together', v: {f: 'os-syn', cap: 'A chemical synapse. Learning changes how strongly the receiving cell answers the same signal.'}, p: `A network is not wired once. Each synapse can become stronger or weaker with use: **plasticity**.

The best studied form is **long-term potentiation** (LTP). It needs a meeting of two events:

1. Glutamate arrives: the sending cell fires.
2. The receiving cell is already active, so the magnesium plug leaves its **NMDA receptor**.

Only then does calcium enter. Calcium brings more **AMPA receptors** to the surface, and the synapse answers more strongly, for hours or longer. So the NMDA receptor works as a **detector of two things at once**.

Weak or badly timed activity does the reverse: **long-term depression**.`, q: {q: 'Why is the NMDA receptor called a coincidence detector?', o: ['It opens only with glutamate and an active cell', 'It opens with any transmitter at rest', 'It counts the spikes in one second', 'It closes as soon as calcium enters'], a: 'It opens only with glutamate and an active cell', w: 'Glutamate alone is not enough, because magnesium blocks the channel until the cell is depolarised.'}},
  {h: 'From synapse to memory to sleep', v: {lab: 'consc/maps/nmda', s: 12, cap: 'NMDA receptors in use, average of 29 people: the whole cortex, the hippocampus and the thalamus.'}, p: `Blocking NMDA receptors stops new learning. **Ketamine** does this, and at higher doses it also cuts a person off from the world. In **anti-NMDA receptor encephalitis**, antibodies take the receptors away: first strange behaviour and memory loss, then seizures, movements and coma. See [[Encephalitis::course.html#infect/5]].

What happens at night? Two ideas, both with support, neither settled:
- **Replay**: patterns of the day run again in sleep and are moved from the hippocampus to the cortex.
- **Scaling down**: waking strengthens many synapses, and deep sleep turns them down again so that there is room for tomorrow.`},
  {h: 'Seven networks', v: {lab: 'consc/maps/nets', s: 14, cap: 'Seven networks found in the resting activity of 1,000 people. One colour, one network, spread over distant places.'}, p: `Put a person in an MRI scanner and ask for nothing. Activity still rises and falls. Areas that rise and fall **together** form a network. In **1,000 people** this gave seven:

- **Visual** and **somatomotor**: each in one place.
- **Dorsal attention**: aim at a goal.
- **Salience** (ventral attention): notice what matters. Insula and cingulate.
- **Limbic**: emotion and value.
- **Control** (frontoparietal): rules and plans.
- **Default mode**: see below.

Seven is a choice. The same data cut more finely gave 17.`, tool: {n: 'Try it: walk through the networks', d: 'Scroll through the brain and find the front and back parts of the default mode network.', h: 'lab.html#consc/maps/nets'}},
  {h: 'The matrix', v: {f: 'cs-conn', cap: 'Each row and column is one of 400 areas. Bright: the two areas rise and fall together at rest. Blocks on the diagonal are the networks.'}, p: `This picture is the raw material of most modern papers on consciousness. Read it like this:

- A **bright block on the diagonal**: areas inside one network agree.
- **Bright off the diagonal**: two networks talk, for example visual with dorsal attention.
- **Dark**: they go their own ways.

Two words you will meet everywhere:
- **Segregation**: clear blocks. Parts are specialised.
- **Integration**: bridges between blocks. Parts share.

Many researchers think that consciousness needs **both at once**.

! This is "functional connectivity": two signals look alike. It does not prove a nerve fibre between them, and it does not say who leads.`, q: {q: 'Two areas have a high value in this matrix. What follows?', o: ['Their signals are similar over time', 'A direct tract joins them', 'One of them drives the other', 'Both are always active'], a: 'Their signals are similar over time', w: 'A third area may drive both. Functional connectivity is a correlation.'}},
  {h: 'The default mode network', v: {lab: 'consc/maps/nets', s: 11, v: 1, cap: 'From the side. Red is the default mode network: front midline, and the posterior cingulate and precuneus at the back.'}, p: `This network is **more active at rest** than in many tasks: front midline, posterior cingulate and precuneus, angular gyrus, parts of the temporal lobe. It works when you remember, plan, think about yourself or about other people.

It lies at the far end of a long **gradient** in the cortex, as far as possible from the areas for seeing and moving.

Link with consciousness: in 14 patients with brain damage and 14 healthy people, connectivity inside this network fell step by step from healthy and locked-in, to minimally conscious, to unresponsive, to coma.

Three cautions:
- It is a **marker**, found in small groups. It does not show that the network makes consciousness.
- Traces of it remain in light anaesthesia and in sleep.
- Patients move in the scanner, and movement fakes connectivity.`, q: {q: 'Default mode connectivity is low in an unresponsive patient. The best statement is:', o: ['It fits with a low level of consciousness', 'It proves that he feels nothing at all', 'It shows that he is locked in', 'It means that the brain is dead'], a: 'It fits with a low level of consciousness', w: 'The values of groups overlap, and movement, drugs and brain damage change them. Use it with the bedside examination and other tests.'}}],
 k: ['LTP needs glutamate and an active receiving cell at the same moment: the NMDA receptor detects both.', 'At rest the cortex falls into networks that are spread over distant places.', 'Functional connectivity is similarity over time, not a wire and not a direction.', 'Default mode connectivity falls with the level of consciousness, as a marker and not as a cause.'],
 x: [{q: 'A young woman has new psychosis, then seizures and odd movements of the mouth. Which receptor is attacked?', o: ['NMDA receptor', 'GABA-A receptor', 'Acetylcholine receptor of muscle', 'Dopamine D2 receptor'], a: 'NMDA receptor', w: 'This is the typical course of anti-NMDA receptor encephalitis. Look for an ovarian teratoma.'},
  {q: 'What do "segregation" and "integration" mean?', o: ['Special parts, and sharing between them', 'Grey matter, and white matter', 'Sleep, and waking', 'Left side, and right side'], a: 'Special parts, and sharing between them', w: 'A system can be split into silent islands or be one uniform mass. Neither seems to support consciousness.'},
  {q: 'Why must a study of unresponsive patients report head movement?', o: ['It creates false connectivity', 'It raises brain glucose', 'It stops the default network', 'It lowers the magnetic field'], a: 'It creates false connectivity', w: 'Movement changes many points at once, so they look connected. Groups that move differently will seem to differ in their networks.'}],
 r: [['Bliss and Collingridge. A synaptic model of memory: long-term potentiation. Nature 1993', 'https://doi.org/10.1038/361031a0'], ['Yeo et al. Organization of the cortex by intrinsic functional connectivity. J Neurophysiol 2011', 'https://doi.org/10.1152/jn.00338.2011'], ['Margulies et al. The default-mode network along a principal gradient. PNAS 2016', 'https://doi.org/10.1073/pnas.1608282113'], ['Vanhaudenhuyse et al. Default network connectivity reflects the level of consciousness. Brain 2010', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2801329']]}
]});
