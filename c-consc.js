/* Course: Consciousness. Six units, added one at a time. Theories are contested: say who claims what. */
(window.COURSES = window.COURSES || {}).consc = {n: 'Consciousness', short: 'Consciousness', lead: 'From the nuclei that keep you awake to the theories that try to explain experience, with real recordings and maps.',
note: 'New to this? Do the Neuroscience course first. Nobody yet knows how the brain makes experience. Each lecture says what is solid, what is likely and what is only a claim. An AI wrote this course from papers; no neurologist has reviewed it.',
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
window.COURSES.consc.units.push(
{n: 'States of consciousness', d: 'Sleep, dreams, anaesthesia, brain injury, seizures.', l: [
{t: 'Awake and aware are not the same', m: 11, g: ['Separate wakefulness, awareness, responsiveness and memory', 'Place each state on the two axes', 'Say what is wrong with one scale of consciousness'],
 s: [
  {h: 'Four words that get mixed up', v: {eeg: 'rem', t: 3, win: 15, cap: 'REM sleep in a healthy adult. The eyes jump, the chin is silent. From outside: no response. From inside: probably a dream.'}, p: `| Word | The question |
| **Wakefulness** | Are the eyes open, is there a sleep-wake cycle? |
| **Awareness** | Is there any experience at all? |
| **Responsiveness** | Does the person do what we ask? |
| **Memory** | Can the person tell us later? |

At the bedside we see the first and the third. We ask about the fourth. But we want to know the **second**, and it can only be inferred.

A dreamer is not awake, does not respond, may forget everything, and still has an experience. Keep this example in mind: it breaks nearly every simple rule.`, q: {q: 'A patient under anaesthesia did not move and remembers nothing. What do we know for sure?', o: ['He did not respond and has no memory', 'He had no experience at all', 'He was in deep sleep', 'His cortex was silent'], a: 'He did not respond and has no memory', w: 'Paralysis can hide a response, and drugs erase memory. Neither shows that there was no experience.'}},
  {h: 'Two axes', v: {lab: 'sleep/night/ok', cap: 'One whole night of a healthy man of 34. Wakefulness goes down and stays down. Awareness does not: it returns in dreams.'}, p: `The usual map has two axes: how **awake**, and how **aware**.

| State | Awake | Aware |
| Healthy waking | High | High |
| Deep sleep, no dream | Low | Low |
| REM dream | Low | **High** |
| Coma | None | None |
| Unresponsive wakefulness | **High** | None seen |
| Minimally conscious | High | Comes and goes |
| Locked-in | High | **High** |

In most states the two go together. Two states pull them apart: **dreaming** (aware, not awake) and **unresponsive wakefulness** (awake, not aware). They are so useful for research because of this.`},
  {h: 'Inside awareness: level and content', v: {lab: 'consc/maps/nets', s: 14, cap: 'Cortical networks. Content, such as a face or a pain, depends on which areas take part.'}, p: `Researchers ask two different questions.

- **Level, or state**: what makes the difference between being conscious at all and not?
- **Content**: you are conscious. Why do you see **this** face and not the nose on your own face?

The methods differ. For the level you compare sleep with waking, or coma with health. For content you keep the person awake and the picture the same, and compare trials on which it was **seen** with trials on which it was **missed**.

The smallest brain process that is enough for one experience is called the **neural correlate of consciousness** (NCC). Note the word: correlate, not cause.`, q: {q: 'A study shows the same faint picture 100 times and compares "seen" with "missed". What does it study?', o: ['Content of consciousness', 'Level of arousal', 'The sleep-wake cycle', 'Long-term memory'], a: 'Content of consciousness', w: 'The person is awake all the time. Only the experience changes while the picture stays the same.'}},
  {h: 'Connected or not', v: {eeg: 's3', t: 0, win: 12, cap: 'Deep sleep. Words still reach the ear. In most sleepers they do not become an experience.'}, p: `For patients a third idea helps. Experience can be **connected** to the world or **disconnected** from it.

- **Connected**: you feel the knife, you hear the surgeon.
- **Disconnected**: you have an experience, but it is made inside. Dreams, and many reports under ketamine.
- **Unconscious**: nothing at all.

For the patient on the table the important goal is not "no dream". It is **no connection**.

! When a person wakes up, ask an open question first: "What was the last thing before you went under? What was the next?" A leading question makes false memories.`},
  {h: 'Is there one scale?', v: {lab: 'consc/maps/ht2a', s: 12, cap: 'Serotonin 2A receptors, the target of psychedelic drugs. These drugs change what is experienced. Is that "more" or "less" consciousness?'}, p: `Words such as "low level" suggest one thermometer from coma to full waking. Critics (Bayne, Hohwy and Owen) say that this is misleading:

- Is a person with dementia **less** conscious than a drunk student? In which units?
- A dreamer has vivid pictures but poor logic. One number cannot hold both.

They prefer **several dimensions**: how rich the content is, whether thought can use it, whether it is under control, whether it is connected.

Practical use: the GCS is a thermometer for **danger**, and a very good one. It is not a meter of experience.`, d: `A famous distinction by the philosopher Ned Block fits here. **Phenomenal** consciousness is what it is like to have an experience. **Access** consciousness is information that you can use for speech, reasoning and action. Experiments measure access, because they need some report. Whether experience can be richer than what we can report is one of the deepest disputes in the field. We return to it in the theories.`, q: {q: 'What does the GCS measure best?', o: ['Responsiveness, as a warning of danger', 'How rich the experience is', 'How much the person will remember', 'Which network has failed'], a: 'Responsiveness, as a warning of danger', w: 'It adds up eye opening, words and movement. An intubated, paralysed or locked-in person can be fully conscious with a low score.'}}],
 k: ['We can see wakefulness and responses. Awareness is always inferred.', 'Dreaming and unresponsive wakefulness show that being awake and being aware can come apart.', 'Research on the level and research on the content ask different questions.', 'No response does not mean no experience.'],
 x: [{q: 'Which state is high in wakefulness with no sign of awareness?', o: ['Unresponsive wakefulness', 'REM sleep', 'Locked-in state', 'Coma'], a: 'Unresponsive wakefulness', w: 'The eyes open and there is a sleep-wake cycle, but no behaviour shows awareness.'},
  {q: 'Why is "correlate" the right word in NCC?', o: ['It occurs with experience but may not cause it', 'It is measured with a correlation test only', 'It is found in every cell', 'It was proposed by philosophers'], a: 'It occurs with experience but may not cause it', w: 'Steps before the experience and steps after it, such as preparing the report, also differ between seen and missed.'},
  {q: 'A paralysed, intubated woman on the ICU has a GCS of 3. What is the danger?', o: ['She may be awake and nobody notices', 'Her score proves brain death', 'She cannot feel pain', 'She needs no sedation'], a: 'She may be awake and nobody notices', w: 'Muscle relaxants remove every response. Judge sedation by other signs and by EEG, and never relax without sedating.'}],
 r: [['Laureys. The neural correlate of (un)awareness. Trends Cogn Sci 2005', 'https://doi.org/10.1016/j.tics.2005.10.010'], ['Bayne, Hohwy and Owen. Are there levels of consciousness? Trends Cogn Sci 2016', 'https://doi.org/10.1016/j.tics.2016.03.009'], ['Sanders et al. Unresponsiveness is not unconsciousness. Anesthesiology 2012', 'https://doi.org/10.1097/ALN.0b013e318249d0a7'], ['Recordings: CAP Sleep Database, PhysioNet', 'https://doi.org/10.13026/C2VC79']]},

{t: 'Sleep and dreams', m: 11, g: ['Say in which stages people dream', 'Describe what differs in the brain when a sleeper dreams', 'Judge the limits of dream reports'],
 s: [
  {h: 'Where does experience go at night?', v: {f: 'cs-night', cap: 'One real night, top of the head. Above: stages, with REM in green. Below: power at each speed.'}, p: `Every night you lose consciousness without an injury and get it back. No other experiment is so cheap and so safe.

The old rule was: REM sleep is dream sleep, the rest is empty. The rule is wrong. When people are woken from **non-REM** sleep, **up to 70%** report some experience. When woken from REM, a few deny any.

So the **same stage** can come with or without experience. That is exactly what a good experiment needs: the state stays the same, only the experience changes.

The stages are in [[Normal sleep and the sleep study::course.html#sleep/1]].`, q: {q: 'Why is it better to compare dream with no dream inside non-REM sleep than to compare REM with non-REM?', o: ['Only the experience differs', 'Non-REM sleep is longer', 'REM sleep has no dreams', 'The EEG is easier to record'], a: 'Only the experience differs', w: 'REM and non-REM differ in chemistry, muscles, eyes and much more. Any of these could explain a difference in the EEG.'}},
  {h: 'The posterior hot zone', v: {lab: 'consc/maps/nets', s: 11, v: 1, cap: 'The cortex near the midline. The hot zone covers the back: visual areas (purple) and the posterior midline (red, behind).'}, p: `Siclari and colleagues woke sleepers hundreds of times and asked: what went through your mind just now? They compared the EEG just before the answer.

Before "I was dreaming", slow waves were **smaller in the back of the cortex**: occipital, parietal and posterior midline areas. This held in non-REM **and** in REM sleep. They called it the **posterior hot zone**. In a further group, watching this zone live let them predict the answer.

A dream of a face went with more fast activity near the face area, a dream of speech near the language area.

So locally, a patch of cortex can "wake up" while the sleeper sleeps on.`, d: `This result is used in a big debate. Supporters of integrated information theory say: the seat of experience is in the back, and the frontal lobes are for thinking and report. Supporters of the global workspace answer: dreamers may use the front less because they do not reflect or report, and a scalp EEG can miss small frontal activity. Keep it for the last unit.`},
  {h: 'Why are we cut off?', v: {eeg: 's2', t: 0, win: 20, cap: 'Light sleep. A spindle and a K-complex: the cortex reacts to a sound and sinks again.'}, p: `The ear works at night. Why do you not hear the clock?

- The thalamus is in **burst mode** and passes signals poorly ([[lecture 2::course.html#consc/2]]).
- Slow waves break the spread from one area to the next.
- In REM the cortex is awake but **busy with itself**. Outside sounds are often built into the dream.

The gate is not closed. Your own name, a crying baby or a smell of smoke wakes people more easily than a neutral sound of the same strength. Something in the sleeping brain still judges meaning, **without** experience, as far as we can tell.`},
  {h: 'Talking with a dreamer', v: {eeg: 'rem', t: 3, win: 15, cap: 'REM sleep. The eyes are not paralysed, so a dreamer who knows that he dreams can send a signal with them.'}, p: `In a **lucid** dream you know that you are dreaming. Trained people can then move their eyes left and right in an agreed pattern, and the recorder shows it, while the chin stays flat and the EEG stays in REM.

In 2021 four teams asked such dreamers simple questions: "eight minus six?" **36 people, 158 questions**. The answer was correct in about **18%**, unclear in about as many. Often there was no answer at all.

18% sounds poor. But each correct answer means that a person in REM sleep heard, calculated and replied. For some minutes the sleeper was connected.`, q: {q: 'Why do the eyes serve as the signal in REM sleep?', o: ['Eye muscles escape the paralysis of REM', 'The eyes are open in REM', 'Eye movements wake the sleeper', 'Only the eyes have spindles'], a: 'Eye muscles escape the paralysis of REM', w: 'Atonia spares the eyes and the diaphragm. In REM sleep behaviour disorder the paralysis fails and the whole body acts the dream.'}},
  {h: 'The weak point: reports', v: {lab: 'sleep/night/old', cap: 'A healthy person of 91 sleeps lightly and wakes often. More waking means more dreams remembered, not more dreams.'}, p: `All dream research hangs on one question asked after waking. So there are always two readings of "nothing":

1. There was **no experience**.
2. There was one, and it was **forgotten** in a second.

Some people say: "I was dreaming, but I do not know what." Is this a lost dream, or only the feeling of one? We do not know.

Forgetting is easy at night because noradrenaline is low and the hippocampus works in another mode.

! Recurrent nightmares after a trauma, and dreams acted out with blows, are symptoms. Ask for them: see [[things in the night::course.html#sleep/3]].`, q: {q: 'A sleeper is woken and says "nothing". The careful conclusion is:', o: ['No experience, or one that was forgotten', 'No experience for certain', 'He was surely in deep sleep', 'He is not telling the truth'], a: 'No experience, or one that was forgotten', w: 'A missing report is weak evidence. This problem returns in anaesthesia and after brain injury.'}}],
 k: ['People report experience in up to 70% of awakenings from non-REM sleep.', 'Dreaming goes with fewer slow waves in the back of the cortex, in REM and in non-REM.', 'A sleeping brain still sorts sounds by meaning.', 'Every dream study depends on memory and report.'],
 x: [{q: 'A man wakes from N3 and reports a clear dream. This is', o: ['common enough to be normal', 'proof of a sleep disorder', 'impossible by definition', 'a sign of a seizure'], a: 'common enough to be normal', w: 'Dreaming is most vivid in REM, but experiences are reported from all stages.'},
  {q: 'What did the live monitoring of the hot zone add to the first finding?', o: ['It predicted the report before asking', 'It proved that the front is useless', 'It showed that REM is not sleep', 'It stopped the dreams'], a: 'It predicted the report before asking', w: 'A prediction on new people is stronger than a difference found afterwards. It is still a correlation.'},
  {q: 'In lucid dreaming the chin EMG is flat. Why does this matter?', o: ['It shows that the person is still in REM', 'It shows that the person is pretending', 'It shows a seizure', 'It shows deep sleep'], a: 'It shows that the person is still in REM', w: 'Without this check one could claim that the person had simply woken up and answered.'}],
 r: [['Siclari et al. The neural correlates of dreaming. Nat Neurosci 2017', 'https://doi.org/10.1038/nn.4545'], ['Konkoly et al. Real-time dialogue between experimenters and dreamers. Curr Biol 2021', 'https://doi.org/10.1016/j.cub.2021.01.026'], ['Night spectrogram: YASA, Vallat and Walker. eLife 2021', 'https://doi.org/10.7554/eLife.70092']]},

{t: 'Anaesthesia: consciousness on a switch', m: 12, g: ['Compare propofol with ketamine', 'Read the EEG of a person going under', 'Explain the isolated forearm test and its result'],
 s: [
  {h: 'Four effects, not one', v: {lab: 'consc/maps/gaba', s: 12, cap: 'GABA-A receptors, average of 16 people. They are all over the cortex, and propofol strengthens them all.'}, p: `"Asleep" is a kind word for patients. General anaesthesia is a drug-induced, reversible coma with four parts:

- **No experience** of the operation
- **No memory**
- **No movement**
- **No strong reaction** of heart and blood pressure to pain

Different drugs give different parts. A muscle relaxant gives only the third. That is the nightmare case: still, and awake.

Sleep and anaesthesia differ in one simple way: you can **wake** a sleeper with pain.`, q: {q: 'Which drug stops movement without touching consciousness?', o: ['Rocuronium', 'Propofol', 'Sevoflurane', 'Ketamine'], a: 'Rocuronium', w: 'It blocks the acetylcholine receptor of muscle. Given without an anaesthetic it produces a paralysed, awake person.'}},
  {h: 'Propofol on the EEG', v: {f: 'cs-prop', cap: 'Frontal EEG of 10 volunteers given propofol more and more, median change from the start. Red: stronger. At zero they stopped answering.'}, p: `Look at the picture from left to right. As the dose rises, a band between about **10 and 17 per second** grows at the front. After the last answer it settles lower and wider, and the slowest waves grow too.

In a careful study of volunteers the moment of losing consciousness came with three changes:
1. very slow waves, **under 1 per second**, grow;
2. alpha **at the back** disappears;
3. a strong, locked alpha appears **at the front**.

On waking, everything runs backwards.

Why might this matter? The slow waves cut activity into short pieces, and the frontal alpha is thought to lock thalamus and frontal cortex into one narrow rhythm. A system that can only hum one note cannot carry much news.`, q: {q: 'What happens to alpha when propofol takes consciousness?', o: ['It leaves the back and appears at the front', 'It grows at the back and stays there', 'It speeds up and turns into gamma', 'It stays as it was while awake'], a: 'It leaves the back and appears at the front', w: 'This move to the front is typical for drugs that strengthen GABA-A. Ketamine does not do it.'}},
  {h: 'Ketamine breaks the rule', v: {lab: 'consc/maps/nmda', s: 12, cap: 'NMDA receptors in use, average of 29 people. Ketamine blocks the channel of this receptor.'}, p: `| | Propofol | Ketamine |
| Target | GABA-A, stronger | NMDA, blocked |
| EEG | Slow waves, frontal alpha | Bursts of gamma and slow waves |
| Breathing | Depressed | Mostly kept |
| On waking | Mostly nothing | Often vivid dreams |

A person under a full dose of ketamine does not respond. On waking many tell of floating, tunnels, other worlds. So they were **unresponsive but probably not unconscious**: disconnected.

This one drug teaches the lesson of the whole unit. If you call everyone unconscious who does not answer, your theory will be wrong.`},
  {h: 'The arm that answers', v: {path: 'cst', cap: 'The corticospinal tract. In the test a cuff keeps the muscle relaxant out of one arm, so this path stays free.'}, p: `How can you ask a paralysed person? Inflate a cuff on one **forearm** before the muscle relaxant goes in. That hand can still move. Then say: "If you hear me, squeeze my hand."

- **260 adults**, normal practice, just after the breathing tube: **4.6%** squeezed.
- **338 young adults** (18 to 40 years): **11%**, more women than men.
- None of the adults in the first study remembered anything afterwards.

So connected consciousness during anaesthesia is **not rare** at the moment of the tube. Awareness that is **remembered** is much rarer.

! Before the tube and the first cut, keep the anaesthetic running without a gap. In the second study the odds were less than half with this habit.`, d: `Is it bad if nobody remembers? People disagree. Most patients who squeezed did not signal pain when asked in similar studies, but some did. A squeeze to command is hard to explain without some understanding. Whether there is a full experience behind it cannot be settled by the squeeze alone.`, q: {q: 'A patient squeezed the hand on command and remembers nothing. What does this show?', o: ['Responding and remembering are separate', 'The test was wrong', 'He was not given any drug', 'He will have nightmares'], a: 'Responding and remembering are separate', w: 'Low doses of most anaesthetics erase new memory long before they stop a response.'}},
  {h: 'Can a monitor see it?', v: {eeg: 's3', t: 0, win: 12, cap: 'Natural deep sleep for comparison. Many monitors give a low number here too, although a shout would wake this person.'}, p: `Machines turn the frontal EEG into one number from 0 to 100. Useful, with limits:

- Made mostly with **GABA** drugs. Under **ketamine** the number can stay high in a person who is deeply under.
- **Muscle** makes it too high. Relaxants make it too low.
- Old people and damaged brains have other normal values.
- **Burst suppression**, flat EEG with bursts, means deeper than needed in most operations.

Anaesthetists more and more read the **raw EEG** and its spectrogram, like the one above.

What we do not have is a meter of experience. The closest candidate, a magnetic pulse with EEG, comes in the unit on measuring.`, tool: {n: 'Try it: compare complexity', d: 'Awake, deep sleep and REM. Which two are close together, and why does that fit this lecture?', h: 'lab.html#consc/waves/s3'}}],
 k: ['Anaesthesia has four parts; stillness alone proves nothing.', 'With propofol, slow waves grow and alpha moves from the back to the front.', 'Ketamine gives unresponsiveness with vivid inner experience.', 'About 1 in 20 adults, and 1 in 9 young adults, can follow a command just after intubation, mostly without memory.'],
 x: [{q: 'Under ketamine the monitor shows a high number, and the patient does not respond. What is the best reading?', o: ['The index does not fit this drug', 'The patient is surely awake', 'The machine is broken', 'More ketamine is always needed'], a: 'The index does not fit this drug', w: 'Ketamine adds fast activity. Judge by dose, clinical signs and raw EEG.'},
  {q: 'Why put a cuff on the forearm?', o: ['To keep the relaxant out of the hand', 'To stop bleeding', 'To measure blood pressure only', 'To numb the arm'], a: 'To keep the relaxant out of the hand', w: 'The hand muscles stay able to move, so the person can answer.'},
  {q: 'Which finding argues that GABA drugs and sleep are not the same?', o: ['Strong frontal alpha while unresponsive', 'Slow waves that appear in both states', 'Closed eyes and slow breathing in both', 'Loss of new memory in both states'], a: 'Strong frontal alpha while unresponsive', w: 'Natural deep sleep has slow waves and spindles, but not this constant frontal alpha. And a sleeper can be woken.'}],
 r: [['Purdon et al. EEG signatures of loss and recovery of consciousness from propofol. PNAS 2013', 'https://doi.org/10.1073/pnas.1221180110'], ['Akeju et al. EEG signatures of ketamine-induced unconsciousness. Clin Neurophysiol 2016', 'http://hdl.handle.net/1721.1/112233'], ['Sanders et al. Connected consciousness after intubation. Anesthesiology 2017', 'https://doi.org/10.1097/ALN.0000000000001479'], ['Lennertz et al. Connected consciousness in young adults. Br J Anaesth 2023', 'https://doi.org/10.1016/j.bja.2022.04.010']]},

{t: 'After brain injury: hidden awareness', m: 14, g: ['Tell coma, unresponsive wakefulness and minimally conscious state apart', 'Examine for the signs that are missed', 'Explain cognitive motor dissociation to a family'],
 s: [
  {h: 'The states', v: {f: 'tb-dai-flair', cap: 'MRI after a severe head injury with torn axons. Damage to long connections is a common cause of a long disorder of consciousness.'}, p: `| State | Eyes | Behaviour |
| **Coma** | Closed | Reflexes only |
| **Unresponsive wakefulness** (UWS, vegetative) | Open at times | Reflexes only |
| **Minimally conscious minus** | Open | Follows a mirror, finds the painful spot |
| **Minimally conscious plus** | Open | Also obeys at times, or says words |
| **Emerged** | Open | Uses objects, or answers yes and no reliably |

Coma rarely lasts longer than some weeks: the patient dies, wakes, or opens the eyes into another state. After **28 days** the disorder is called **prolonged**.

Do not say "persistent vegetative" to a family. The word sounds like a plant and like forever. "He is awake, but we see no sign that he is aware **yet**" is kinder and more exact.`, tool: {n: 'Try it: which state?', d: 'Tick what you see at the bedside and read which state it fits.', h: 'lab.html#consc/state'}},
  {h: 'We get it wrong too often', v: {f: 'dm-wernicke', cap: 'Wernicke disease: bright areas around the aqueduct and the inner thalamus. A cause of drowsiness that can be treated if you think of it.'}, p: `In one study 44 patients had been called vegetative by the agreement of their team. A standard scale, the **Coma Recovery Scale-Revised** (CRS-R), found signs of awareness in **18 of them: 41%**.

Why so many?
- Awareness **comes and goes**. One visit at 8 in the morning is not enough: repeat the test, at least five times in short order.
- **Use a mirror** for following with the eyes. People follow their own face better than a pen.
- The patient may be unable to answer: **deaf, aphasic, weak, in pain, blind**.
- Something treatable lies on top: **sedatives, infection, hydrocephalus, seizures without jerks, low sodium, low thyroid**.

! Before you say "no awareness": stop sedatives if you can, treat pain, sit the patient up, ask the nurse and the family what they saw.`, q: {q: 'Which object is best to test whether the eyes follow?', o: ['A mirror', 'A pen', 'A torch', 'A white coat'], a: 'A mirror', w: 'The own face catches attention strongly. Testing with other objects misses some patients who do follow.'}},
  {h: 'Hidden awareness', v: {lab: 'consc/maps/nets', s: 11, v: 1, cap: 'Cortical networks. When you imagine playing tennis, movement areas (blue) become active although you lie still.'}, p: `In 2006 a woman who seemed vegetative was asked in the scanner to imagine **playing tennis**, then walking through her house. Her brain did what healthy brains do. She understood, and she could not show it.

The name is **cognitive motor dissociation** (CMD): the mind follows, the body does not.

- **First days** in intensive care, EEG: **16 of 104** unresponsive patients (15%).
- **Later**, six centres, EEG or fMRI: **60 of 241** patients without any answer at the bedside (**25%**).

Read the other half of that study as well. Among patients who **did** obey at the bedside, the test was positive in only **38%**. So a negative test proves nothing: it misses most people who are certainly aware.`, q: {q: 'The EEG command test is negative in an unresponsive man. What do you tell the family?', o: ['It does not exclude awareness', 'It proves that he is not aware', 'He will not recover', 'The test must be repeated until positive'], a: 'It does not exclude awareness', w: 'The test needs attention, hearing, language and effort for minutes. It is negative in most patients who obey at the bedside.'}},
  {h: 'What will happen?', v: {eeg: 'closed', t: 0, win: 8, cap: 'A healthy EEG with an alpha rhythm that reacts. After injury, a background that returns and reacts is a good sign.'}, p: `Better outlook:
- **trauma** rather than lack of oxygen;
- **minimally conscious** rather than unresponsive;
- younger age, and change in the first weeks;
- hidden awareness: in the intensive care study **44%** of these patients could be alone for 8 hours a day after one year, against **14%** of the others.

Recovery can be slow. Some people with trauma improve after a year or more. The American guideline asks doctors **not** to say in the first 28 days that the outlook is hopeless everywhere.

These numbers come from groups. They do not decide about one person.`, d: `Very early withdrawal of treatment hides the truth about recovery. If everyone expects death, treatment stops, death follows, and the next table of numbers looks even worse. This is called a **self-fulfilling prophecy**. Ask of each prediction study: how many died because treatment was stopped?`},
  {h: 'Treatment and care', v: {lab: 'consc/maps/d2', s: 12, cap: 'Dopamine receptors. Amantadine acts partly on dopamine. The striatum is part of the loop that drives the thalamus.'}, p: `- **Amantadine** is the only drug with good evidence: after **trauma**, started 4 to 16 weeks after the injury, 100 to 200 mg twice a day, it speeds recovery during treatment. Check the kidney function and the risk of seizures.
- **Treat what hides awareness**: pain, spasms, infection, hydrocephalus, sedatives.
- **Zolpidem** wakes a very few patients for hours. Most do not respond.
- **Stimulation** of the thalamus, the vagus nerve or through the skull is still research. See [[EEG microstates::epi.html#micro]] for one way to measure change.

Talk **to** the patient, not over the bed. Say who you are and what you will do. Assume that pain can be felt, and treat it.

In Saudi Arabia, as elsewhere, decisions about limits of treatment follow the law and the hospital's rules. Ask your senior and the ethics committee early.`, q: {q: 'Which patient fits the evidence for amantadine?', o: ['Trauma 6 weeks ago, minimally conscious', 'Cardiac arrest 2 days ago, in coma', 'Trauma 5 years ago, recovered', 'Stroke yesterday, aphasic'], a: 'Trauma 6 weeks ago, minimally conscious', w: 'The trial included patients 4 to 16 weeks after a head injury who were unresponsive or minimally conscious.'}}],
 k: ['Open eyes do not mean awareness, and no answer does not mean no awareness.', 'Without a standard scale about 4 in 10 "vegetative" patients are misjudged. Repeat the CRS-R and use a mirror.', 'One in four patients without any answer can follow a command in EEG or fMRI; a negative test excludes nothing.', 'Look for what can be treated, and speak to the patient.'],
 x: [{q: 'A woman opens her eyes, follows her face in a mirror, and never obeys. What is this?', o: ['Minimally conscious minus', 'Unresponsive wakefulness', 'Coma', 'Emerged'], a: 'Minimally conscious minus', w: 'Following with the eyes is a sign of awareness. Obeying, clear words or intentional answers would make it "plus".'},
  {q: 'A man after a pons bleed is called vegetative. He blinks twice when asked. What now?', o: ['Test for locked-in state and build a code', 'Record the blinks as a reflex', 'Repeat the scale in six months', 'Give amantadine for four weeks first'], a: 'Test for locked-in state and build a code', w: 'Blinking or looking up on request may be the only way out. Families often notice it first.'},
  {q: 'Why is the 25% not simply "the rate of hidden awareness in all patients"?', o: ['The centres chose the patients they could test', 'The test is always positive', 'Only children were included', 'It counted patients who obeyed'], a: 'The centres chose the patients they could test', w: 'It was a convenience sample from expert centres, younger and longer after the injury. The true rate elsewhere is unknown.'}],
 r: [['Giacino et al. Practice guideline: disorders of consciousness. Neurology 2018', 'https://doi.org/10.1212/WNL.0000000000005926'], ['Schnakers et al. Diagnostic accuracy of the vegetative and minimally conscious state. BMC Neurol 2009', 'https://doi.org/10.1186/1471-2377-9-35'], ['Bodien et al. Cognitive motor dissociation. N Engl J Med 2024', 'https://doi.org/10.1056/NEJMoa2400645'], ['Claassen et al. Brain activation in unresponsive patients. N Engl J Med 2019', 'https://doi.org/10.1056/NEJMoa1812757'], ['Owen et al. Detecting awareness in the vegetative state. Science 2006', 'https://doi.org/10.1126/science.1130197']]},

{t: 'Seizures and psychedelics: the same brain, changed in minutes', m: 11, g: ['Explain how a small seizure can take consciousness away', 'Compare three seizure types by what is lost', 'Say what psychedelics change and what remains unknown'],
 s: [
  {h: 'The puzzle of the small seizure', v: {eeg: 'szl', t: 25, win: 20, cap: 'A left temporal seizure. Rhythmic waves grow in the left temporal rows while the right side stays quiet.'}, p: `A seizure in one temporal lobe can leave a person staring, unable to answer, with no memory afterwards. But surgeons remove a whole temporal lobe, and the patient stays conscious. So the temporal lobe is **not** the seat of consciousness.

What happens then? Recordings inside the skull gave a hint. During such seizures the temporal lobe fires fast, and **far away**, in the frontal and parietal cortex, large **slow waves** appear. They look like deep sleep.

When the seizure stays small and the person keeps talking, these slow waves are missing.`, q: {q: 'Why can the temporal lobe not simply be the seat of consciousness?', o: ['People stay conscious after its removal', 'It has no link to memory at all', 'It is too small to have seizures', 'It lies too deep to be recorded'], a: 'People stay conscious after its removal', w: 'Losing consciousness in a temporal seizure must therefore come from an effect on other areas.'}},
  {h: 'Network inhibition', v: {g: 'deep'}, p: `Blumenfeld's **network inhibition hypothesis** joins the pieces:

1. The seizure spreads from the temporal lobe to deep midline structures.
2. There it **inhibits** the arousal systems: basal forebrain, thalamus, upper brainstem.
3. The cortex loses its drive and falls into slow waves.

So a focal seizure may switch the cortex off **from below**, by the same system as in [[lecture 1::course.html#consc/1]].

Support: recordings in patients, blood flow studies, and rats in which stimulating the arousal nuclei during a seizure brought waking behaviour back. Trials of thalamic stimulation to keep people conscious during seizures have begun.`},
  {h: 'Three ways to lose it', v: {eeg: 'g3', t: 2, win: 8, cap: 'Generalised spike and wave at about 3 per second. It starts and stops at once, like consciousness in an absence.'}, p: `| Seizure | What is lost | Afterwards |
| **Absence** | A gap of seconds, mid-sentence | Goes on as if nothing happened |
| **Focal impaired** | Answers and memory; movements may go on | Slow, confused return |
| **Tonic-clonic** | Everything | Deep sleep, then confusion |

In absences attention can suffer more than simple movements: some children go on tapping but miss a question.

This is why the 2025 classification asks you to test **two things** in every focal seizure: can they **respond** during it, and can they **recall** it? See [[Naming seizures::course.html#epi/2]].

! If you see a seizure, test it. Say a word, for example "apple", and ask for a hand squeeze. Afterwards ask: which word did I say?`, q: {q: 'During a seizure a man cannot speak. Later he repeats the word you told him. What was impaired?', o: ['Speech, not awareness', 'Awareness completely', 'Memory only', 'Nothing at all'], a: 'Speech, not awareness', w: 'He heard and remembered. This can be a seizure of the language area. Calling it "unconscious" would be wrong, and it matters for driving and safety.'}},
  {h: 'Psychedelics: another direction', v: {lab: 'consc/maps/ht2a', s: 12, cap: 'Serotonin 2A receptors, average of 29 people: almost only cortex, rich in association areas.'}, p: `Psilocybin, LSD and DMT stimulate the **serotonin 2A** receptor. The person stays awake and connected, but pictures, time and the sense of self change.

In 2024 seven healthy adults were scanned about 18 times each, before, during and after psilocybin in a hospital. During the drug:
- networks **lost their borders**: areas that normally swing together did so less;
- the change was more than **three times** that of a stimulant drug, and largest in the **default mode network**;
- it was larger when the experience was stronger;
- most was gone the next day. A weaker link between the hippocampus and the default mode network lasted for weeks.`, d: `The signal also becomes **richer**: the complexity measures that fall in deep sleep rise above normal waking with psilocybin, LSD and a low dose of ketamine. Does this mean "more conscious"? No one knows. It shows that complexity follows something about the **variety** of brain states, and that the scale has no natural top at normal waking.`},
  {h: 'What this does not show', v: {f: 'cs-conn', cap: 'Resting connectivity of 400 areas in healthy people. Psychedelics blur the borders between these blocks for some hours.'}, p: `Be careful with three jumps:

- From "the default mode network changed" to "the **self** lives there". Many areas changed, and stimulants and sleep change this network too.
- From "feels deeply true" to "is true". A drug can produce the **feeling of insight** without an insight.
- From small, open studies to treatment. People know when they got a psychedelic, and hope is strong. Trials are running; outside them it is not an approved treatment in most countries, and it is illegal in Saudi Arabia.

Risks are real: panic, dangerous acts, long psychosis in people with a personal or family history, and bad mixes with other drugs.

What these drugs give to science is a third comparison. Sleep and anaesthesia take consciousness **away**. Psychedelics **change** it while it stays.`, q: {q: 'Psilocybin studies are hard to blind. Why does that matter?', o: ['Expectation can produce part of the effect', 'The scanner detects the drug', 'Blinding is illegal', 'The dose cannot be measured'], a: 'Expectation can produce part of the effect', w: 'Nearly everyone notices the drug. Hope and belief then add to the result, above all in mood and in reports of meaning.'}}],
 k: ['A focal seizure can switch off distant cortex by inhibiting the arousal systems.', 'Test both response and recall in every seizure you see.', 'Psychedelics act on serotonin 2A receptors, blur network borders and change content rather than remove consciousness.', 'A strong experience is not proof, neither for the patient nor for a theory.'],
 x: [{q: 'Which EEG sign goes with loss of consciousness in a temporal seizure?', o: ['Slow waves over frontal and parietal cortex', 'Loss of all activity', 'Faster alpha at the back', 'Spindles on the seizure side'], a: 'Slow waves over frontal and parietal cortex', w: 'They are seen when consciousness is impaired and are much smaller when it is preserved.'},
  {q: 'A teacher says: "She stops for five seconds many times a day." What is the first test?', o: ['EEG with hyperventilation', 'MRI with contrast', 'Blood lead level', 'Nerve conduction'], a: 'EEG with hyperventilation', w: 'This is the picture of absences. Overbreathing for some minutes often brings one on, and spike and wave appears.'},
  {q: 'Complexity is above waking values under a psychedelic. The safest conclusion is:', o: ['Brain states vary more than usual', 'The person is more intelligent', 'The person is unconscious', 'The EEG is an artefact'], a: 'Brain states vary more than usual', w: 'The measure counts variety in the signal. It does not measure truth, value or intelligence.'}],
 r: [['Englot et al. Impaired consciousness in temporal lobe seizures: cortical slow activity. Brain 2010', 'https://doi.org/10.1093/brain/awq316'], ['Blumenfeld. What is a seizure network? 2014', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6287499'], ['Siegel et al. Psilocybin desynchronizes the human brain. Nature 2024', 'https://doi.org/10.1038/s41586-024-07624-5'], ['Schartner et al. Increased signal diversity with ketamine, LSD and psilocybin. Sci Rep 2017', 'https://doi.org/10.1038/srep46421']]}
]});
window.COURSES.consc.units.push(
{n: 'Measuring the brain', d: 'What each method sees, what it misses, and how it is used.', l: [
{t: 'EEG in numbers: power and connectivity', m: 12, g: ['Turn a raw EEG into a spectrum and a connectivity value', 'Name the traps: reference, volume conduction, muscle', 'Say how well EEG numbers separate patient groups'],
 s: [
  {h: 'From lines to numbers', v: {eeg: 'closed', t: 0, win: 8, cap: 'Real EEG, eyes closed. The eye sees alpha at once. A computer needs a recipe.'}, p: `Reading by eye is fast and good for spikes. For consciousness research we need numbers that can be compared. The path is always similar:

1. **Clean**: filter, remove bad electrodes, blinks and muscle.
2. **Choose a reference**, for example the average of all electrodes.
3. **Cut** into pieces of some seconds.
4. **Compute**: power, connectivity, complexity.
5. **Compare** with statistics that were planned before.

Each step has choices. Two honest teams can take the same file and get different numbers. So a good paper writes down every choice, or shares the code.`},
  {h: 'Power', v: {f: 'cs-night', cap: 'The power of one night. Each column is the spectrum of 30 seconds.'}, p: `**Absolute power** is how strong a band is, in µV². It depends on the skull, the electrodes and the age.

**Relative power** is the share of a band in the whole. It avoids some of this, but it has its own trap: the shares add up to 100%. If delta rises, alpha **must** fall in the numbers, even if the alpha cells do exactly what they did before.

In patients with disorders of consciousness the usual picture is: more **delta**, less **alpha**. Alpha that is present, lies at the back and reacts is a good sign.`, tool: {n: 'Try it: relative power', d: 'Open N3, then eyes closed. Watch how the four shares move together.', h: 'lab.html#consc/waves/s3'}, q: {q: 'Relative alpha falls from 40% to 20% while absolute alpha is unchanged. What happened?', o: ['Another band grew', 'Alpha cells died', 'The eyes closed', 'The filter was off'], a: 'Another band grew', w: 'Shares must add up to 100%. Always look at absolute values too.'}},
  {h: 'Connectivity', v: {f: 'cs-conn', cap: 'A connectivity matrix, here from resting MRI. EEG gives the same kind of picture, for each band.'}, p: `Connectivity asks: do two places behave alike **more than by chance**?

| Measure | Asks |
| Coherence | Same rhythm, steady relation? |
| Phase lag index | Steady relation **with a delay**? |
| wSMI | Do the patterns share information? |
| Granger, transfer entropy | Does the past of A help to predict B? |

The last row is called "directed". It is a prediction, not a proof of a cause.

Why insist on a delay? One strong source reaches **many electrodes at the same instant**, because current spreads through the head. This is **volume conduction**. Two electrodes then look connected although only one place is active. A real signal through nerve fibres needs milliseconds.`, q: {q: 'Two neighbouring electrodes show a perfect relation with zero delay. First thought?', o: ['One source seen twice', 'A very strong tract', 'A seizure on both sides', 'High consciousness'], a: 'One source seen twice', w: 'Volume conduction is instant. Measures that ignore zero delay protect against it, and may miss some true zero-delay links.'}},
  {h: 'What works in patients', v: {eeg: 's3', t: 0, win: 12, cap: 'Deep sleep in a healthy person: much delta, little variety. Many unresponsive patients show a similar picture while their eyes are open.'}, p: `**2014, Paris**: 181 recordings with many electrodes, patients and healthy people. Dozens of measures were compared. The best families were:
- power of **slow** waves (too much),
- **complexity** (too low),
- **information shared** over long distance (too little).

**2018, Paris and Liège**: 327 recordings of patients. A computer learned on one group and was tested on another. It told unresponsive from minimally conscious with an area under the curve of about **0.77**.

What is 0.77? Take one patient from each group: the computer orders them correctly in 77 of 100 pairs. A coin gives 50. That is useful for research and **not enough** for a decision about one person.`, q: {q: 'AUC 0.77 means that', o: ['77 of 100 mixed pairs are ordered correctly', '77% of patients are conscious', '77% will recover', '23% have no EEG'], a: '77 of 100 mixed pairs are ordered correctly', w: 'It describes how well two groups are separated, not the chance for one person.'}},
  {h: 'Traps that fool good people', v: {eeg: 'mus', t: 4, win: 8, cap: 'Movement and muscle. Patients move more, or differently, than healthy people.'}, p: `- **Muscle and movement.** They differ between groups, so they create differences between groups.
- **Drugs.** Benzodiazepines add beta, antiseizure medicines slow alpha.
- **Drowsiness.** An unresponsive patient may be asleep during the recording. Note the eyes and the time.
- **Circular diagnosis.** If the bedside label is wrong in 4 of 10, a perfect test will seem imperfect, and a test that copies the error will seem perfect.
- **Too many measures, too few people.** 50 measures in 20 patients will always give "significant" ones.

! When you read a paper, ask four things. Were drugs listed? Was the examiner blind to the EEG? Was the recipe fixed before? Was it tested on **new** patients?`}],
 k: ['Relative power adds up to 100%: one band can only rise if another falls.', 'Zero delay between electrodes is often volume conduction.', 'Slow power, complexity and shared information are the most reliable EEG markers so far.', 'Group separation near 0.77 helps research and does not decide about one patient.'],
 x: [{q: 'A new marker separates 12 from 12 patients perfectly. What do you want next?', o: ['A test on new patients elsewhere', 'Use on the ward at once', 'A larger font in the figure', 'More markers in the same 24'], a: 'A test on new patients elsewhere', w: 'Small groups give lucky results. Only new data show whether the marker holds.'},
  {q: 'Why does the choice of reference matter?', o: ['Every line is a difference', 'It sets the time', 'It removes muscle', 'It changes the skull'], a: 'Every line is a difference', w: 'The EEG shows the voltage between two points. Change the second point and all values change.'},
  {q: 'A patient group has more beta than healthy people. Simple explanation?', o: ['Benzodiazepines', 'Better attention', 'Deeper sleep', 'Younger age'], a: 'Benzodiazepines', w: 'Extra fast activity at the front is a classic drug effect.'}],
 r: [['Sitt et al. Neural signatures of consciousness in patients. Brain 2014', 'https://doi.org/10.1093/brain/awu141'], ['Engemann et al. Robust EEG-based classification of states of consciousness. Brain 2018', 'https://doi.org/10.1093/brain/awy251'], ['Donoghue et al. Periodic and aperiodic components. Nat Neurosci 2020', 'https://doi.org/10.1038/s41593-020-00744-x']]},

{t: 'Evoked potentials: the brain answers', m: 12, g: ['Explain averaging', 'Name MMN, P300 and N400 and what each needs', 'Explain why P3b is no longer a simple sign of consciousness'],
 s: [
  {h: 'A whisper in a stadium', v: {f: 'cs-n400', cap: 'Average of 100 related and 100 unrelated word pairs in one person. The lines part between 300 and 500 ms.'}, p: `The answer of the brain to one word is a few microvolts. The ongoing EEG is ten times larger. How can you see it?

Show many words. Cut the EEG around each one and take the **mean**. What follows the word every time stays. Everything else is sometimes up, sometimes down, and cancels out. Noise falls with the **square root** of the number of trials: 100 trials, ten times less.

What is left is an **evoked** or **event-related potential** (ERP). Names say direction and time: **N400** is negative, near 400 ms.`, tool: {n: 'Try it: find the signal', d: 'Start with one trial. Go up to 100 and see when you would believe it.', h: 'lab.html#consc/erp'}, q: {q: 'You go from 25 to 100 trials. The noise becomes', o: ['half as large', 'a quarter as large', 'the same', 'four times larger'], a: 'half as large', w: 'The square root of 4 is 2. Doubling the quality costs four times the trials.'}},
  {h: 'Three waves to know', v: {lab: 'consc/maps/nets', s: 14, cap: 'The networks. MMN arises mostly in hearing areas; the late P300 spreads over frontal and parietal networks.'}, p: `| Wave | Brought out by | Needs attention? |
| **MMN** (100 to 250 ms) | One odd tone among equal ones | No |
| **P300**, late part P3b | An odd event that you look for | Yes |
| **N400** | A word that does not fit | Partly |

**MMN**, mismatch negativity, appears even when you read a book, and also in some patients in coma. There, its return predicts **waking up** quite well. Its absence predicts little.

**N400** shows that a word was processed **for meaning**. If the N400 is there in a silent patient, language reached a high level. It does not prove that he understood it with awareness, because words that are masked and not seen can give a small N400 too.`},
  {h: 'The local and global test', v: {eeg: 'open', t: 0, win: 8, cap: 'An awake, attentive person. The global rule is found only by someone who follows the sounds over many seconds.'}, p: `A clever design from Paris uses groups of five sounds.

- **Local** rule: beep beep beep beep **boop**. The last sound is odd within one second. The brain answers with an MMN, **automatically**.
- **Global** rule: if "beep beep beep beep boop" is played again and again, then five equal beeps are the **surprise**. To notice this you must keep the rule in mind for many seconds.

The global answer was seen only in people who **noticed** the rule. Healthy people who were distracted lost it. Most unresponsive patients lacked it; some minimally conscious patients had it. These patient groups were small.

So: present, it speaks strongly for consciousness. Absent, it says nothing, because aware people who do not attend lose it too.`, q: {q: 'A patient shows the local but not the global effect. What is right?', o: ['The hearing areas work; awareness is open', 'He is certainly unconscious', 'He is deaf', 'He follows commands'], a: 'The hearing areas work; awareness is open', w: 'The local effect needs no awareness. A missing global effect is also common in aware people who do not pay attention.'}},
  {h: 'The fall of P3b', v: {lab: 'consc/maps/nets', s: 17, cap: 'Attention and control networks at a higher level. Is their late activity the experience, or the work after it?'}, p: `For years the P3b was the star. In experiments with pictures at the edge of seeing, "seen" trials had a large P3b and "missed" trials none. The global workspace theory took it as the **ignition** of consciousness.

Then a simple question was asked: what if people see the picture but have **nothing to report**? In 2020 Cohen, Pitts and colleagues showed clearly visible pictures with no task. People saw them. The P3b was **gone**.

So P3b seems to follow the use of an experience: deciding, remembering, pressing. What remained was an earlier negative wave over the sensory areas, near 200 ms, the **awareness negativity**. Is this the true correlate? That is being argued now.`, d: `The defenders answer: the participants may have paid less attention, or may have had a weaker form of access without a P3b. This is a good example of how the field moves. A marker is proposed, a smarter design takes away the report, and the marker fails or survives. These designs are called **no-report paradigms**.`, q: {q: 'What is the idea of a no-report paradigm?', o: ['To separate seeing from telling', 'To save time', 'To test people in coma only', 'To avoid statistics'], a: 'To separate seeing from telling', w: 'If brain activity disappears when nothing must be reported, it belonged to the report and not to the experience.'}},
  {h: 'In the clinic', v: {f: 'ms-vep', cap: 'A visual evoked potential, the same method in daily use: how late does the answer of the visual cortex come?'}, p: `You know this method already. The **visual evoked potential** shows a slow optic nerve in multiple sclerosis. In coma after cardiac arrest, the **somatosensory** evoked potential of the median nerve is one of the best bad signs: if the cortical answer (N20) is missing on **both** sides after the first day, recovery of consciousness is very unlikely.

Note the difference:
- **Short latency** waves test the **wire**: nerve, brainstem, first cortex.
- **Late** waves test the **use**: surprise, meaning, attention.

! N20 missing on both sides is used for outlook after **cardiac arrest** and only together with other findings. After trauma, or with a neck injury or a swollen arm, it can mislead.`}],
 k: ['Averaging keeps what follows the event and cancels the rest.', 'MMN is automatic, N400 shows processing of meaning, P3b needs a task.', 'The global effect speaks for consciousness when present; its absence proves nothing.', 'P3b disappears when a visible picture needs no report.'],
 x: [{q: 'A comatose patient shows a clear MMN. This suggests', o: ['a better chance of waking', 'full awareness now', 'a hearing aid is needed', 'brain death'], a: 'a better chance of waking', w: 'The MMN shows that sensory memory in the cortex works. It does not prove awareness.'},
  {q: 'N400 is present in a patient with no behaviour. The best statement is:', o: ['Words are processed for meaning', 'He agrees with what is said', 'He will speak soon', 'The EEG is wrong'], a: 'Words are processed for meaning', w: 'This is more than hearing and less than proof of understanding with awareness.'},
  {q: 'Why did P3b lose its status?', o: ['It vanishes without a task though people see', 'It was never measured well in healthy people', 'It is found in animals but not in humans', 'It comes before the picture is shown'], a: 'It vanishes without a task though people see', w: 'A true correlate must be there whenever the experience is there.'}],
 r: [['Bekinschtein et al. Conscious processing of auditory regularities. PNAS 2009', 'https://doi.org/10.1073/pnas.0809667106'], ['Cohen et al. Perceptual awareness and postperceptual processing. J Neurosci 2020', 'https://doi.org/10.1523/JNEUROSCI.0120-20.2020'], ['Dembski, Koch and Pitts. Perceptual awareness negativity. Trends Cogn Sci 2021', 'https://doi.org/10.1016/j.tics.2021.05.009'], ['N400 recording: M. van Vliet, neuroscience_tutorials', 'https://github.com/wmvanvliet/neuroscience_tutorials']]},

{t: 'EEG microstates', m: 12, g: ['Explain how microstates are found', 'Read duration, occurrence, coverage and transitions', 'Judge a microstate paper in disorders of consciousness'],
 s: [
  {h: 'A film of maps', v: {f: 'cs-micro', cap: 'Above: four maps found in a real resting EEG (nose up, red positive, blue negative). Below: two seconds; the colour shows which map is active.'}, p: `So far we looked at electrodes one by one. Now look at all of them at **one instant**: you get a **map** of the voltage on the scalp.

Play the film of maps and something surprising happens. The map does not change smoothly. It stays almost the same for about **60 to 120 ms**, then jumps to another one. These short stable periods are **microstates**. Dietrich Lehmann described them in the 1980s and called them possible "atoms of thought".

Different maps must come from different active sources. So a change of map means a change of **network**. That is the strength of the method: millisecond steps, whole brain, cheap.`},
  {h: 'The recipe', v: {eeg: 'closed', t: 0, win: 8, cap: 'The raw material: resting EEG with closed eyes. Alpha drives much of what microstates show.'}, p: `1. Filter (often 2 to 20 Hz or 1 to 40 Hz), clean, average reference.
2. At every moment compute the **global field power** (GFP): how hilly is the map?
3. Take the maps at the **peaks** of GFP. There the signal is strongest.
4. **Cluster** them (k-means or a similar method). Plus and minus are treated as the same map, because the sign flips with every wave.
5. Choose the **number** of maps. Four was the habit; five to seven often fit better.
6. Give each moment the label of the map it fits best.

In the picture above four maps explain **79%** of the variance at the peaks, and one microstate lasts **77 ms** on average.`, tool: {n: 'Look closer', d: 'The full microstate page of this site, with the same recording.', h: 'epi.html#micro'}, q: {q: 'Why is the sign of the map ignored?', o: ['The sign flips with each wave of the same source', 'The electrodes cannot measure plus', 'Negative maps are artefacts', 'The nose is always positive'], a: 'The sign flips with each wave of the same source', w: 'An alpha source swings between plus and minus ten times a second while the active network stays the same.'}},
  {h: 'Four numbers', v: {lab: 'consc/maps/nets', s: 14, cap: 'Resting networks from MRI. Microstates have been linked to such networks, but the match is not one to one.'}, p: `| Number | Means |
| **Duration** | How long one lasts, in ms |
| **Occurrence** | How often per second |
| **Coverage** | Share of the total time |
| **Transitions** | Which follows which |

They are not independent: coverage is roughly duration times occurrence.

The classic maps have letters, **A to D**. Reviews link them, loosely, to sound and language (A), vision (B), self and memory (C), attention and control (D), and salience (E).

Be careful with such labels. Studies disagree, the letters were not always given to the same maps, and one map can come from several sources.`, q: {q: 'Coverage of map D rises, duration stays the same. What must have risen?', o: ['Occurrence', 'GFP', 'The number of maps', 'The sampling rate'], a: 'Occurrence', w: 'Coverage is about duration times occurrence. If one stays, the other must change.'}},
  {h: 'In disorders of consciousness', v: {f: 'tb-dai-swi', cap: 'Small bleeds from torn axons after trauma. When the long connections are damaged, network timing changes.'}, p: `The idea is attractive: no task, no effort, a bedside EEG of some minutes.

What has been reported:
- In one study time spent in **microstate D** in the alpha range helped to separate patient groups.
- In 84 patients (27 minimally conscious, 57 unresponsive) the pattern of microstates differed with the level of consciousness.
- During **hyperbaric oxygen** after trauma, microstate D increased in the minimally conscious group, and A in the unresponsive group.
- In healthy people microstates become **longer** in deep sleep.

So timing does change with consciousness. But studies are small, and they use different numbers of maps, filters and templates. Results for a single map often point in different directions.`, d: `Why would a microstate get longer? One reading: the brain moves less freely between networks. Another: there is simply more slow activity, so each map lasts longer because each wave is slower. Before you claim the first, you must exclude the second, for example by comparing with the spectrum of the same recording or with surrogate data that have the same spectrum.`},
  {h: 'How to judge a microstate paper', v: {f: 'cs-n400', cap: 'A reminder from the last lecture: a real effect appears when many trials agree. The same is true for studies.'}, p: `1. **Maps**: how many, and why this number? Shown in a figure?
2. **Template**: same maps for all groups, or separate? Separate maps can make a difference that is only a naming problem.
3. **Recording**: eyes open or closed, minutes, electrodes, drugs, time of day.
4. **Diagnosis**: CRS-R repeated, examiner blind?
5. **Statistics**: four numbers times four maps are already 16 tests. Were they corrected?
6. **Change over time**: same patients before and after? Was there a control group? Patients also recover by themselves.
7. **Effect size** with an interval, not only p.

For a **meta-analysis**, only combine values that mean the same: the same map, the same band, the same state of the eyes.

! Until these points are solved, microstates are a research tool. They do not decide about a patient.`, q: {q: 'A study finds longer microstates after treatment, without a control group. What is missing?', o: ['Proof that time alone did not do it', 'A larger number of maps', 'A colour figure', 'A stronger filter'], a: 'Proof that time alone did not do it', w: 'Many patients improve by themselves in the first months. Without a comparison group the treatment gets the credit.'}}],
 k: ['A microstate is a map that stays stable for about 60 to 120 ms.', 'Duration, occurrence, coverage and transitions describe the sequence.', 'Links between letters and networks are loose.', 'In disorders of consciousness the results are promising, small and hard to compare.'],
 x: [{q: 'What does a jump from one map to another mean?', o: ['Other sources are now active', 'The electrode moved', 'The person blinked', 'The reference changed'], a: 'Other sources are now active', w: 'Different voltage maps must have different sources inside the head.'},
  {q: 'Two studies report opposite results for "microstate C". First check?', o: ['Do the two maps C look the same?', 'Which journal is better?', 'Which group was older by name?', 'Was the font the same?'], a: 'Do the two maps C look the same?', w: 'Letters are given by hand or by template. The same letter can stand for different maps.'},
  {q: 'Why can more delta alone lengthen microstates?', o: ['Slower waves change the map more slowly', 'Delta removes the GFP peaks', 'Delta comes from the eyes', 'It adds electrodes'], a: 'Slower waves change the map more slowly', w: 'So a longer duration may only repeat what the spectrum already showed.'}],
 r: [['Michel and Koenig. EEG microstates as a tool for studying whole-brain networks. Neuroimage 2018', 'https://doi.org/10.1016/j.neuroimage.2017.11.062'], ['Tarailis et al. The functional aspects of resting EEG microstates: a systematic review. Brain Topogr 2024', 'https://doi.org/10.1007/s10548-023-00958-9'], ['Zhang et al. Microstates in disorders of consciousness, 84 patients. CNS Neurosci Ther 2022', 'https://doi.org/10.1111/cns.14003'], ['Microstates during hyperbaric oxygen therapy. CNS Neurosci Ther 2025', 'https://doi.org/10.1111/cns.70220'], ['MICROSTATELAB, toolbox with a tutorial. Brain Topogr 2024', 'https://doi.org/10.1007/s10548-023-01003-5']]},

{t: 'fMRI and PET: pictures of blood and sugar', m: 11, g: ['Explain what BOLD and FDG measure', 'Compare the methods by time and place', 'Read the numbers of PET and fMRI in unresponsive patients'],
 s: [
  {h: 'What the scanner sees', v: {f: 'sl-fnd-fmri', cap: 'A published fMRI result. The coloured areas are a statistical comparison drawn on an anatomical scan, not a photograph of thoughts.'}, p: `Functional MRI does not see nerve cells. It sees **blood**.

Active cells call for blood, and more oxygen arrives than they use. Blood with much oxygen disturbs the magnet less, so the signal rises by about 1 to 5%. This is the **BOLD** signal.

It is **late**: it starts after 1 to 2 seconds and peaks after about 5. A thought that lasts 200 ms and another right after it melt into one hump.

It is **relative**. There is no "activity = 7". You always compare: task against rest, seen against missed.`, q: {q: 'What does BOLD measure directly?', o: ['A change in blood oxygen', 'Spikes of single cells', 'Glucose use', 'Electrical current'], a: 'A change in blood oxygen', w: 'Nerve activity is inferred through the link between cells and blood vessels. That link can be damaged by stroke, drugs or age.'}},
  {h: 'The trade-off', v: {eeg: 'rem', t: 3, win: 10, cap: 'EEG sees each tenth of a second. It cannot tell you which millimetre.'}, p: `| Method | Time | Place |
| EEG, at the bedside | 1 ms | Centimetres |
| MEG | 1 ms | About 1 cm |
| fMRI | Seconds | 2 to 3 mm |
| FDG PET | 30 minutes | About 5 mm |
| Electrodes inside | 1 ms | 1 mm, few places |

No method has everything. That is why strong studies use **several on the same question**. The large test of two theories in 2025 used fMRI, MEG and electrodes inside the skull, with 256 people in all.`},
  {h: 'PET: sugar and receptors', v: {f: 'dm-ftdpet', cap: 'FDG PET in a patient with dementia. Areas that use less glucose show less colour: the front of the brain is affected.'}, p: `**FDG PET** shows how much **glucose** each area used during half an hour. The whole brain of a healthy person burns about 20% of the energy of the body. In unresponsive patients the brain runs at roughly **half** the normal rate.

The place matters too. A network of frontal and parietal areas is low in unresponsive patients and partly kept in minimally conscious ones.

**Receptor PET** uses other tracers. All maps in the [[brain maps tool::lab.html#consc/maps/gaba]] were made like this. They tell you where a drug **can** act.`, q: {q: 'Which question can receptor PET answer?', o: ['Where can this drug bind?', 'When did the thought begin?', 'Which fibres are torn?', 'Is there a seizure now?'], a: 'Where can this drug bind?', w: 'It shows the density of binding places. It has no useful time resolution.'}},
  {h: 'In unresponsive patients', v: {lab: 'consc/maps/nets', s: 17, cap: 'The frontal and parietal areas (orange, green, red) whose glucose use falls most when awareness is lost.'}, p: `In Liège, 126 patients had repeated CRS-R examinations, FDG PET and an fMRI with mental tasks (Lancet 2014).

| | FDG PET | fMRI task |
| Finds minimally conscious patients | **93%** | 45% |
| Agrees with the bedside | 85% | 63% |
| Predicts the outcome at 1 year | 74% | 56% |

And 13 of 41 patients (**32%**) who were unresponsive on the scale showed brain activity that fits with some consciousness. Nine of them later regained some consciousness.

Why is the task so weak? It asks for hearing, language, memory, will and stillness, all at once. PET asks for nothing.`, q: {q: 'Why does FDG PET find more minimally conscious patients than an fMRI task?', o: ['It needs no cooperation', 'It is faster than EEG', 'It has no radiation', 'It measures speech'], a: 'It needs no cooperation', w: 'The patient lies still while the tracer is taken up. Every step that a task demands is a step at which an aware patient can fail.'}},
  {h: 'Reading brain pictures with care', v: {f: 'cs-conn', cap: 'Connectivity depends on cleaning, on movement and on the chosen atlas. The picture hides these choices.'}, p: `- **Reverse inference.** "The insula lit up, so he felt disgust." The insula takes part in a hundred things. The step from area to feeling is weak.
- **Threshold.** The colours start where the authors decided. An empty area is not a silent area.
- **Many tests.** A brain has 100,000 points. Without correction some will always "light up". A famous joke study found "activity" in a dead salmon this way.
- **Movement.** Half a millimetre is enough to fake connectivity.
- **Small groups.** Linking brain to behaviour across people may need thousands.

! With a patient, a picture convinces a family more than words. Say clearly what it shows, and what it cannot show.`, q: {q: 'A paper says: "the amygdala was active, so the patients were afraid". What is the error?', o: ['Reverse inference', 'Volume conduction', 'Averaging', 'Low sampling rate'], a: 'Reverse inference', w: 'The amygdala answers to many things: novelty, faces, value. Fear is one of several possibilities.'}}],
 k: ['BOLD shows blood oxygen, seconds late; FDG PET shows glucose over half an hour.', 'EEG knows when, fMRI knows where.', 'In one large study PET found 93% of minimally conscious patients, the fMRI task 45%.', 'From an active area to a feeling is a weak step.'],
 x: [{q: 'You want to know whether area A or area B answers first to a flash. Which method?', o: ['EEG or MEG', 'FDG PET', 'Resting fMRI', 'CT'], a: 'EEG or MEG', w: 'The order is a matter of tens of milliseconds. Blood is far too slow.'},
  {q: 'PET shows kept metabolism in an unresponsive man. What do you do?', o: ['Repeat the CRS-R and look for a way to communicate', 'Tell the family that he is fully aware', 'Ignore it', 'Stop rehabilitation'], a: 'Repeat the CRS-R and look for a way to communicate', w: 'The scan changes the probability, and the work at the bedside follows from it.'},
  {q: 'Why does fMRI need a comparison?', o: ['The signal has no absolute meaning', 'The magnet is too weak', 'The brain is silent at rest', 'It saves time'], a: 'The signal has no absolute meaning', w: 'Only differences between conditions or relations between areas can be read.'}],
 r: [['Stender et al. PET and functional MRI in disorders of consciousness. Lancet 2014', 'https://doi.org/10.1016/S0140-6736(14)60042-8'], ['Logothetis. What we can do and what we cannot do with fMRI. Nature 2008', 'https://doi.org/10.1038/nature06976'], ['Hansen et al. Receptor maps of the human brain. Nat Neurosci 2022', 'https://doi.org/10.1038/s41593-022-01186-3']]},

{t: 'Knock on the brain: TMS-EEG and complexity', m: 11, g: ['Explain the perturbational complexity index', 'Say what the numbers in patients mean', 'Separate complexity from noise'],
 s: [
  {h: 'Why not just listen?', v: {lab: 'consc/maps/nets', s: 14, cap: 'Cortical networks. Will a knock on one of them echo in the others?'}, p: `Listening to a resting brain has a weakness: two areas may look linked because a third drives both. If you want to know whether a bell is cracked, you **strike** it and listen to the sound.

**Transcranial magnetic stimulation** (TMS) is the hammer. A short magnetic pulse starts activity in a small piece of cortex, through the intact skull. Sixty or more EEG electrodes record the echo for 300 ms.

No hearing, no language, no will is needed. The patient does nothing. That makes it so interesting for people who cannot answer.`},
  {h: 'Two kinds of echo', v: {eeg: 's3', t: 0, win: 12, cap: 'Natural deep sleep. In this state the echo of a pulse is one large wave that stays at home.'}, p: `| State | The echo |
| Awake | Travels to distant areas, changes its shape many times |
| Deep sleep, propofol, xenon | One big slow wave, dies near the coil |
| REM dream, **ketamine** | Travels and changes again, as in waking |

Look at the last row. In REM and under ketamine the person does not respond, but reports an experience afterwards. The echo is like waking. So it follows the **experience** and not the **response**. No other measure had shown this so clearly.

In deep sleep the cells answer and then fall silent for a moment, the off-period. The chain is cut, as you saw in [[lecture 3::course.html#consc/3]].`, q: {q: 'Under ketamine the echo is complex although the person lies still. This fits with', o: ['experience without response', 'deep unconsciousness', 'a seizure', 'a broken coil'], a: 'experience without response', w: 'People wake from ketamine and tell vivid stories. The index stays in the conscious range.'}},
  {h: 'One number: PCI', v: {f: 'cs-prop', cap: 'The passive way: the spectrum under propofol. PCI asks another question: how does the brain react?'}, p: `How do you turn an echo into a number? **Zip** it.

A file full of repeats becomes very small when zipped. A rich file stays large. The **perturbational complexity index** (PCI) turns the echo into zeros and ones for each place and time and compresses it. Large means: it **spreads** (integration) and it is **different** in each place (differentiation).

Only both together give a high number. One wave everywhere at once: easy to zip, low. A small local wave: also low.

It was built to catch the idea behind **integrated information theory**. But you can use the number without believing the theory.`, tool: {n: 'Try it: a simpler cousin', d: 'The meter zips plain EEG, without a pulse. Compare deep sleep, REM and waking.', h: 'lab.html#consc/waves/rem'}, q: {q: 'An echo is the same large wave in all electrodes. Its PCI is', o: ['low', 'high', 'impossible to compute', 'negative'], a: 'low', w: 'It spreads but is the same everywhere, so it contains little information and compresses well.'}},
  {h: 'The test in patients', v: {f: 'tb-dai-flair', cap: 'Brain injury with torn axons. If the connections are gone, the echo cannot travel.'}, p: `In 2016 the limit was set first in people who could **tell** whether they had been conscious: awake, asleep, dreaming, under anaesthesia, and patients who can speak. One border separated all of them.

Then it was used in patients who cannot answer:
- **38 minimally conscious** patients: **94.7%** were above the border.
- **43 unresponsive** patients: **9** were above it.

Who are these nine? Perhaps people whose consciousness is cut off from every exit. We cannot be sure, because nobody can ask them.

What is missing: large studies from many centres, and an easy machine. Few hospitals have it. Patients with metal in the head or with seizures need extra care.`, q: {q: 'Why was the border first tested in people who could report?', o: ['Their answer shows if there was experience', 'They sleep longer and more deeply at night', 'Their skulls let the pulse pass better', 'The law demands healthy people first'], a: 'Their answer shows if there was experience', w: 'To test any meter of consciousness you need cases in which you know the truth. In unresponsive patients you do not.'}},
  {h: 'Complexity is not magic', v: {eeg: 'open', t: 0, win: 8, cap: 'Awake, eyes open: varied activity. But pure noise would be even harder to compress.'}, p: `Three limits to remember:

- **Noise is complex too.** White noise cannot be zipped at all. So a high number in a raw EEG may be muscle. PCI avoids part of this by counting only what the **pulse** changed.
- **It measures capacity**, a brain that is able to have experience. It does not tell **what** is experienced, or whether there is pain.
- **Complex is not conscious by definition.** A computer network or the cerebellum may score in some way. Whether that means experience depends on your theory.

! For now: a high PCI in a silent patient is a strong reason to look again, talk to the patient and try every way of communication. A low PCI does not allow you to stop looking.`}],
 k: ['TMS-EEG asks how the cortex reacts, not what it does by itself.', 'In waking, REM and ketamine the echo is rich; in deep sleep and propofol it is simple.', 'PCI found 94.7% of minimally conscious patients, and 9 of 43 unresponsive ones were above the border.', 'High complexity can also be noise: always ask how it was measured.'],
 x: [{q: 'What is the main advantage of TMS-EEG over a command test?', o: ['The patient need not hear, understand or obey', 'It is cheaper and faster than using a mirror', 'It shows what the patient thinks about', 'It needs neither electrodes nor a computer'], a: 'The patient need not hear, understand or obey', w: 'Deaf, aphasic or paralysed patients can be tested.'},
  {q: 'Which pair gives a similar echo?', o: ['REM and waking', 'N3 and waking', 'Propofol and REM', 'N3 and ketamine'], a: 'REM and waking', w: 'Both can carry experience. N3 without dreams and propofol form the other pair.'},
  {q: 'An EEG full of muscle has very high complexity. What now?', o: ['Clean it before you interpret', 'Report high consciousness', 'Lower the border', 'Add more electrodes'], a: 'Clean it before you interpret', w: 'Muscle is irregular, so it raises the number without any change in the brain.'}],
 r: [['Casali et al. A theoretically based index of consciousness. Sci Transl Med 2013', 'https://doi.org/10.1126/scitranslmed.3006294'], ['Casarotto et al. Stratification of unresponsive patients. Ann Neurol 2016', 'https://doi.org/10.1002/ana.24779'], ['Sarasso et al. Consciousness and complexity during propofol, xenon and ketamine. Curr Biol 2015', 'https://doi.org/10.1016/j.cub.2015.10.014']]}
]});
window.COURSES.consc.units.push({n: 'The mind', d: 'Seeing, attending, remembering, being someone.', l: [
{t: 'How the brain builds what you see', m: 11, g: ['Explain why seeing is a construction', 'Separate the quick path up from the path back', 'Name what each visual area adds'],
 s: [
  {h: 'The eye sends less than you think', v: {f: 'os-field', cap: 'From the eye to the cortex. Each half of the world goes to the opposite hemisphere.'}, p: `Your experience of this page is wide, sharp, coloured and steady. The signal from the eye is none of these.

- It is **sharp only in the centre**, about the size of your thumbnail at arm's length.
- It has a **hole** in each eye, where the nerve leaves.
- It **jumps** about three times a second with the eyes.

You notice none of it. So experience is not a copy of the signal. Something is added and something is hidden on the way.`, tool: {n: 'Try it: find your blind spot', d: 'You need one hand and ten seconds.', h: 'lab.html#consc/self/spot'}, q: {q: 'Why do you not see a black hole in your blind spot?', o: ['The brain fills it from its surroundings', 'The optic nerve has light cells of its own', 'The hole moves too fast for the eye', 'The lens bends the light around it'], a: 'The brain fills it from its surroundings', w: 'With both eyes open the other eye helps as well. With one eye, a line is often seen to continue.'}},
  {h: 'Areas with a job', v: {lab: 'consc/maps/nets', s: 11, cap: 'The purple network at the back does vision. The green one next to it directs the eyes and attention.'}, p: `The first area, **V1**, answers to small edges at one place. Later areas answer to larger and more complex things.

| Area lost | What is lost | Still there |
| V4 region | Colour: the world turns grey | Shape, movement |
| V5 / MT | Movement: poured tea looks frozen | Colour, shape |
| Fusiform area | Known faces | Voices, objects |

Two big routes leave V1. The **lower** one, to the temporal lobe, asks **what** is it. The **upper** one, to the parietal lobe, asks **where** is it and how do I grasp it.

Patient **D.F.** had damage in the lower route. She could not say how a slot was turned. But she posted a card through it without trouble. Her hand knew more than she could report.`, d: `How clean this split is, is debated. Later work found that D.F. also has damage in other places and that she uses touch and eye movements to help. The main point is accepted: action can use visual information that does not reach report.`, q: {q: 'A patient pours tea and sees the stream frozen like ice. Which region?', o: ['V5 / MT', 'V4', 'Fusiform face area', 'The optic nerve'], a: 'V5 / MT', w: 'Loss of motion vision is called akinetopsia. It is rare and needs damage on both sides.'}},
  {h: 'Up, and then back', v: {eeg: 'open', t: 2, win: 8, cap: 'Awake with open eyes. Signals run up and down the visual system all the time.'}, p: `When a picture appears, a first wave runs up through the areas. It is fast: in about **100 ms** it has reached most of them. This is the **feedforward sweep**.

Then the signal comes **back**: higher areas talk to lower ones. This is **recurrent**, or re-entrant, processing. The fibres for the way back are at least as many as those for the way up.

Why does it matter here? A group around Victor Lamme says: the sweep up is unconscious, and seeing starts with the way back. One kind of test uses magnetic pulses. A pulse on V5 makes people see a moving flash. A second pulse on **V1**, a few hundredths of a second **later**, takes the flash away. So V1 is needed after V5, as the idea predicts.

Objection: this shows that feedback is **needed** for that flash. It does not show that it is **enough**.`, q: {q: 'What does "feedforward sweep" mean?', o: ['The first fast wave from V1 to higher areas', 'The slow return from the frontal lobe to V1', 'The movement of the eyes over a picture', 'A wave of sleep that crosses the cortex'], a: 'The first fast wave from V1 to higher areas', w: 'It takes about a tenth of a second. What happens after it is the centre of the debate.'}},
  {h: 'Seeing as a best guess', v: {f: 'cs-conn', cap: 'Cortical areas are strongly linked in both directions. Expectations can travel against the stream.'}, p: `The signal is always open to several readings. A dark patch can be dark paint or a shadow. The brain must choose. In the 1860s Helmholtz called this **unconscious inference**.

The modern form is **predictive processing**:

1. Higher areas guess what is there.
2. Lower areas compare the guess with the signal.
3. Only the **error** is sent up, and the guess is corrected.

What you see is then the best guess. In one study sound and a faint picture were paired many times. After that some people heard the sound when only the picture came. People who hear voices did so more often. This fits the idea that a **too strong guess** becomes a hallucination.

Objection: the idea is so flexible that it can explain almost any result afterwards. The cells for "guess" and "error" have not been clearly separated in people.`, tool: {n: 'Try it: the same grey', d: 'Is the bar lighter on the left?', h: 'lab.html#consc/self/same'}, q: {q: 'In predictive processing, what travels upwards?', o: ['The difference between guess and signal', 'The complete picture from the eye', 'The name of the object in words', 'The plan for the next movement'], a: 'The difference between guess and signal', w: 'What was predicted well need not be sent again. That saves traffic.'}},
  {h: 'In the clinic', v: {f: 'ha-draw-aura', cap: 'A girl of eight drew her migraine: pain on the left and zigzag lines. The lines were real for her, but no light made them.'}, p: `Seeing without a stimulus, or a stimulus without seeing:

- **Charles Bonnet syndrome**: a person who loses sight sees people, patterns or flowers, and knows they are not real. The cortex lacks input and makes its own. The mind is healthy.
- **Migraine aura**: a slow wave crosses the visual cortex and is **seen** as a growing zigzag line.
- **Occipital seizure**: coloured balls for seconds.
- **Anton syndrome**: both visual cortices are destroyed, and the patient insists that he can see.

! Ask every person with poor sight: "Do you sometimes see things that others do not?" Most are afraid to tell. Explain that the eyes are the cause and not madness.`}],
 k: ['The signal from the eye is small, jumpy and has a hole. Experience is not.', 'Each visual area adds something, and damage takes away exactly that.', 'The first wave up takes about 100 ms. Whether the way back makes it conscious is debated.', 'Predictive processing says: you see the best guess. Strong idea, hard to test.'],
 x: [{q: 'D.F. cannot tell how a slot is turned but posts a card through it. What does this suggest?', o: ['Action can use vision that is not reported', 'She is pretending not to see the slot', 'Her eyes are damaged and not her brain', 'The temporal lobe guides the hand'], a: 'Action can use vision that is not reported', w: 'The upper route, to the parietal lobe, was mostly working.'},
  {q: 'A blind man of 80 sees small children in his room and knows they are not real. Most likely?', o: ['Charles Bonnet syndrome', 'Schizophrenia', 'Anton syndrome', 'Delirium'], a: 'Charles Bonnet syndrome', w: 'Loss of sight, insight kept, only visual. In delirium attention and waking would be disturbed.'},
  {q: 'A pulse on V1 after a pulse on V5 removes the moving flash. What is the careful conclusion?', o: ['V1 is still needed after V5 was active', 'V1 alone creates all visual experience', 'V5 has no role in seeing movement', 'Magnetic pulses make people blind'], a: 'V1 is still needed after V5 was active', w: 'Needed is not the same as enough.'}],
 r: [['Goodale et al. A neurological dissociation between perceiving objects and grasping them. Nature 1991', 'https://doi.org/10.1038/349154a0'], ['Lamme and Roelfsema. The distinct modes of vision offered by feedforward and recurrent processing. Trends Neurosci 2000', 'https://doi.org/10.1016/S0166-2236(00)01657-X'], ['Pascual-Leone and Walsh. Fast backprojections from the motion to the primary visual area. Science 2001', 'https://doi.org/10.1126/science.1057099'], ['Powers et al. Pavlovian conditioning-induced hallucinations. Science 2017', 'https://doi.org/10.1126/science.aan3458']]},

{t: 'Attention and awareness are not the same', m: 11, g: ['Say what attention does in the brain', 'Explain two ways to miss something in plain sight', 'Argue for and against separating the two'],
 s: [
  {h: 'What attention does', v: {lab: 'consc/maps/nets', s: 17, cap: 'Green: dorsal attention, you choose. Pink: salience, the world calls you.'}, p: `More arrives than you can use. **Attention** selects.

- **By choice**: you look for your keys. The dorsal network, in the parietal lobe and the frontal eye field.
- **By call**: a door slams. The ventral or salience network, stronger on the right.

Attention works like a volume knob. Cells for the chosen place or feature answer more strongly and more reliably. You can move it **without moving the eyes**.

**Awareness** is something else: that there is an experience at all. In daily life the two travel together. Do they always?`, q: {q: 'You keep your eyes on the speaker but attend to your neighbour. This is', o: ['covert attention', 'neglect', 'a saccade', 'change blindness'], a: 'covert attention', w: 'The eyes stay. Only the selection inside the brain moves.'}},
  {h: 'Blind in plain sight', v: {f: 'tb-contusion', cap: 'Every scan is a search. What you look for decides what you find.'}, p: `In 1999 people counted ball passes in a film. A person in a **gorilla suit** walked through the scene. About **half** did not see it. This is **inattentional blindness**.

Experts are not safe. In 2013 radiologists searched lung scans for nodules. In the last case a gorilla, 48 times the size of a nodule, was put into the picture. **20 of 24** did not report it, and most of them had looked **straight at it**.

**Change blindness** is the cousin: a large change goes unnoticed when a short gap hides the jolt.

! Read a scan with a fixed list, every region, every time. And after the first finding, go on: the second one is the one that gets missed.`, tool: {n: 'Try it: what is different?', d: 'First with the gap, then without.', h: 'lab.html#consc/self/change'}, q: {q: 'Most radiologists had looked at the gorilla. What does this show?', o: ['Looking is not the same as noticing', 'Their eyesight was poor in the dark room', 'The picture was too small to be seen', 'Experts never make this type of error'], a: 'Looking is not the same as noticing', w: 'The image fell on the sharp centre of the eye and still was not reported.'}},
  {h: 'The blink of attention', v: {f: 'cs-n400', cap: 'The wave for meaning. It also appears for words that fall into the attentional blink.'}, p: `Letters run past, ten per second. Find two digits. If the second comes **200 to 500 ms** after the first, it is often missed. Later than that it is seen again. Attention is busy and cannot be called back at once.

What happens to the missed item? In 1996 words were placed in the blink. People could not report them. But a word that did not fit the sentence frame still gave an **N400**, as large as for seen words. So the brain had read the **meaning** of a word that the person denied seeing.

This is one of the best cases of deep processing without report.`, tool: {n: 'Try it: the blink of attention', d: '16 short rounds. Then see your own numbers.', h: 'lab.html#consc/self/blink'}, q: {q: 'A word in the blink gives a normal N400 but is not reported. What was lost?', o: ['The step to report, not the reading', 'The image on the retina', 'The reading of the letters', 'The hearing of the word'], a: 'The step to report, not the reading', w: 'Meaning was worked out. Whether the word was not experienced, or experienced and at once forgotten, is open.'}},
  {h: 'Can you have one without the other?', v: {eeg: 'closed', t: 0, win: 8, cap: 'Alpha waves are linked to attention: they grow over areas that are not in use.'}, p: `Christof Koch and Naotsugu Tsuchiya said yes, in both directions:

| | Evidence | Objection |
| **Attention without awareness** | An invisible picture can still draw attention and improve the next answer at that place | Was it truly invisible? |
| **Awareness without attention** | The gist of a scene is reported while the eyes and mind do a hard task elsewhere | A little attention may be left over |

Attention and awareness can even pull in **opposite** directions. In one study on afterimages, more attention made them weaker and more visibility made them stronger.

Most researchers accept the first row. The second row is disputed: when the other task is hard enough, people miss the scene too.`, q: {q: 'Which finding is accepted by most?', o: ['Attention can go to something not seen', 'Awareness never needs any attention', 'The two words mean exactly the same', 'Attention exists only in humans'], a: 'Attention can go to something not seen', w: 'So attention is not enough for awareness. Whether it is needed is still argued.'}},
  {h: 'Is experience rich or thin?', v: {lab: 'consc/maps/nets', s: 20, cap: 'The upper brain. Orange control areas hold the few things you can report.'}, p: `Look up for one second. You feel that you saw the **whole** room. But you can name only a few things.

- **Rich view** (Ned Block): experience holds more than you can report. He separates **phenomenal** consciousness, what it is like, from **access** consciousness, what you can use and tell.
- **Thin view** (Daniel Dennett, Michael Cohen): you get a few objects plus a **summary** of the rest, and a false feeling of richness.

The problem: to test the rich view you must ask, and asking tests only access. This is why the same data are used by both sides. Keep the two words apart. Much confusion in this field comes from mixing them.

! In delirium attention comes and goes. A patient who did not answer in the morning may answer at noon. For a question about consciousness, one bad moment proves nothing.`}],
 k: ['Attention selects. Awareness is having an experience.', 'About half miss the gorilla; 20 of 24 radiologists missed it on a lung scan.', 'In the attentional blink, meaning is still read from words that cannot be reported.', 'Phenomenal means what it is like. Access means what you can use and tell.'],
 x: [{q: 'You find a fracture on a CT and overlook a small bleed on the next slice. Which habit helps most?', o: ['A fixed list for every scan', 'Looking longer at the fracture', 'A brighter screen', 'Reading faster'], a: 'A fixed list for every scan', w: 'The first finding takes the attention. A list brings it back.'},
  {q: 'The second of two digits is missed most often when it follows the first after', o: ['300 ms', '20 ms', '1 second', '2 seconds'], a: '300 ms', w: 'The blink lasts from about 200 to 500 ms. An item directly after the first is often spared.'},
  {q: 'What is the main difficulty in proving that experience is richer than report?', o: ['Every test needs a report', 'The eye is too slow', 'EEG cannot be recorded', 'Animals cannot be used'], a: 'Every test needs a report', w: 'This is the reason for no-report experiments, see the part on evoked potentials.'}],
 r: [['Koch and Tsuchiya. Attention and consciousness: two distinct brain processes. Trends Cogn Sci 2007', 'https://doi.org/10.1016/j.tics.2006.10.012'], ['Drew et al. The invisible gorilla strikes again. Psychol Sci 2013', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3964612'], ['Luck et al. Word meanings can be accessed but not reported during the attentional blink. Nature 1996', 'https://doi.org/10.1038/383616a0'], ['van Boxtel et al. Opposing effects of attention and consciousness on afterimages. PNAS 2010', 'https://doi.org/10.1073/pnas.0913292107'], ['Cohen et al. What is the bandwidth of perceptual experience? Trends Cogn Sci 2016', 'https://doi.org/10.1016/j.tics.2016.03.006']]},

{t: 'Memory: what you keep of your experience', m: 11, g: ['Separate working memory from long-term memory', 'Show what a patient without new memories teaches', 'Judge reports that come after the event'],
 s: [
  {h: 'The small desk', v: {lab: 'consc/maps/nets', s: 18, cap: 'Orange: control network. It keeps things in mind and works on them.'}, p: `**Working memory** holds things for seconds while you use them: a phone number, the start of this sentence.

It is small: about **four** things for most people. You can cheat by making larger pieces: 1-9-9-0 is four digits but one year.

The frontal and parietal control areas keep it going, together with the area that first saw or heard the thing. The cells need not fire the whole time. Some of it may be stored in synapses for a few seconds, "silent" on the EEG.

Everything you are thinking about now is in it. So is working memory the **same** as consciousness?`, q: {q: 'About how many separate things can most adults keep in mind?', o: ['Four', 'One', 'Twelve', 'Thirty'], a: 'Four', w: 'The old number seven counted items that people had grouped.'}},
  {h: 'Can you hold what you never saw?', v: {eeg: 'open', t: 0, win: 8, cap: 'A few seconds of one brain. To prove an effect of 5 in 100 you need hundreds of rounds and hundreds of people.'}, p: `In 2011 a small study said yes. People saw a striped patch so briefly that they said "nothing". Two seconds later they judged its direction a little better than chance.

Was it real? In 2026 came a large answer: **19 laboratories, 531 people, 720 rounds each**.

- Right in "unseen" rounds: **55%**. Pure guessing gives 50%.
- People who could detect the patch better also did better on the "unseen" rounds.
- The authors conclude that some unconscious working memory exists.

How to read this: the effect is there and it is **tiny**. And the second result warns us: some "unseen" rounds may have been seen a little. Working memory and awareness overlap greatly, but they are probably not identical.`, q: {q: 'Why does it matter that better detectors did better on "unseen" rounds?', o: ['Some of those rounds may have been seen a little', 'It proves that nobody saw the patch at all', 'It shows that the computers were broken', 'It means that the sample was too small'], a: 'Some of those rounds may have been seen a little', w: 'The word "unseen" comes from a report, and people differ in how careful they are with it.'}},
  {h: 'The patient who stayed in the present', v: {f: 'dm-mta4', cap: 'Very small hippocampi on both sides, here from ageing and disease. New events no longer stay.'}, p: `In 1953 a surgeon removed the inner part of both temporal lobes of **Henry Molaison**, "H.M.", to treat epilepsy. The seizures improved. But he kept no new event for the rest of his life. He met his doctors every day for the first time.

And yet he was awake, polite and funny. He could talk, hold a number in mind, and answer questions about his childhood. So:

- **Consciousness does not need new long-term memories.**
- Memory is not one thing. He learned to draw in a mirror, better each day, and each day he said he had never done it.

| Kind | Example | Conscious recall? |
| Events | Your last birthday | Yes |
| Facts | Riyadh is a capital | Yes |
| Skills and habits | Riding a bicycle | No |`, q: {q: 'H.M. improves at mirror drawing but does not remember any practice. Which memory works?', o: ['Skill memory', 'Memory for events', 'Memory for facts', 'None of them'], a: 'Skill memory', w: 'It depends on the basal ganglia, the cerebellum and the cortex, and not on the hippocampus.'}},
  {h: 'No memory is not no experience', v: {f: 'cs-prop', cap: 'Propofol and waking. What the person says later is only one source.'}, p: `This is the trap of the whole field. Nearly all evidence is a **report afterwards**. If memory fails, the report fails too.

- **Midazolam**: the patient talks with you and obeys, and remembers nothing. He was conscious.
- **Transient global amnesia**: for some hours a person asks the same question every few minutes. Fully awake, no new memory.
- **Dreams**: wake someone in REM and there is a story. Ask at breakfast and it is gone.
- **Focal seizure**: some patients answered the nurse and deny it later. So test **during** the seizure: say a word, give an order, ask for the word afterwards.

! "I do not remember" and "I was not there" are two different sentences. Ask what the witnesses saw.`, q: {q: 'After a sedated endoscopy a patient recalls nothing. The nurse says he obeyed every order. He was', o: ['conscious without memory', 'unconscious the whole time', 'in REM sleep and dreaming', 'in a minimally conscious state'], a: 'conscious without memory', w: 'Obeying orders shows awareness. The drug blocked the storing.'}},
  {h: 'Memory writes as well as reads', v: {eeg: 's2', t: 0, win: 10, cap: 'Stage N2. Spindles and slow waves of sleep are linked to storing the day.'}, p: `Each time you recall something, you **build** it again from pieces. New pieces slip in.

In the "lost in the mall" study of 1995 relatives helped to suggest a childhood event that never happened. **25%** of 24 people came to report it at least in part. A repeat in 2023 with 123 people counted **35%**.

But in 2025 other researchers went through the same transcripts. They argued that most of these were vague or partial, and that a full false memory is **much rarer**. The dispute goes on. So: memories can be changed, and it is **not** shown that whole events are easily planted.

For consciousness research this means: ask **early**, ask **open** questions ("What was the last thing in your mind?"), and never suggest the answer.`}],
 k: ['Working memory holds about four things for seconds.', 'Unconscious working memory exists perhaps, but the effect is tiny: 55% against 50%.', 'H.M. was fully conscious without new memories of events.', 'No memory does not prove no experience.'],
 x: [{q: 'Which question after an awakening in the sleep laboratory is best?', o: ['What was in your mind just before I called?', 'Did you dream of something nice or sad?', 'You were dreaming of water, is that right?', 'Why did you not have a dream tonight?'], a: 'What was in your mind just before I called?', w: 'Open, early and without a hint.'},
  {q: 'Which patient shows that consciousness does not need new memories of events?', o: ['H.M.', 'A patient in coma', 'A patient in deep sleep', 'D.F.'], a: 'H.M.', w: 'He lived for 55 years after the operation, awake and able to talk.'},
  {q: 'A woman of 62 asks "What are we doing here?" every two minutes for five hours and knows her name. No weakness, next day well. Most likely?', o: ['Transient global amnesia', 'Minimally conscious state', 'Absence status', 'Alzheimer disease'], a: 'Transient global amnesia', w: 'Sudden loss of new memory with clear consciousness, over within a day. Stroke and seizures must still be considered.'}],
 r: [['Scoville and Milner. Loss of recent memory after bilateral hippocampal lesions. 1957', 'https://doi.org/10.1136/jnnp.20.1.11'], ['Franco-Martínez et al. Replicating the unconscious working memory effect. Neurosci Conscious 2026', 'https://doi.org/10.1093/nc/niaf046'], ['Cowan. The magical number 4 in short-term memory. Behav Brain Sci 2001', 'https://doi.org/10.1017/S0140525X01003922'], ['Murphy et al. Lost in the mall again. Memory 2023', 'https://doi.org/10.1080/09658211.2023.2198327'], ['University College London. Implanting false memories much harder than claimed in court. 2025', 'https://www.ucl.ac.uk/news/2025/jan/implanting-false-memories-much-harder-claimed-court']]},

{t: 'The self: who is having the experience?', m: 11, g: ['Split the self into parts that can be lost alone', 'Explain the rubber hand and what weakens it', 'Read the Libet experiment with care'],
 s: [
  {h: 'Not one thing', v: {lab: 'consc/maps/nets', s: 12, v: 1, cap: 'Side view near the midline. Red: default mode network, active when you think about yourself.'}, p: `"I" feels like one thing. The clinic shows several:

| Part | The feeling | Lost in |
| **Ownership** | This is my arm | Right parietal stroke: "It is my brother's arm" |
| **Agency** | I move it | Alien hand, functional movement disorder |
| **Place** | I am here, behind my eyes | Out-of-body experience |
| **Story** | I am the person who did that | Severe amnesia, dementia |

Each can go while the others stay. And in all of them the person is **conscious**. So a normal self is not needed for experience. Whether some **minimal** self, a bare feeling that this is mine, is always there, is a live debate in philosophy.`, q: {q: 'A man sees his hand button his shirt and says: "It does this on its own." What is disturbed?', o: ['Agency', 'Ownership', 'Place', 'Story'], a: 'Agency', w: 'He knows the hand is his. He does not feel that he moves it.'}},
  {h: 'The rubber hand', v: {f: 'os-homun', cap: 'The body map of the sensory strip. Ownership needs more than this map: sight, touch and position must agree.'}, p: `Hide your real hand. Put a rubber hand in front of you. Somebody strokes **both with a brush at the same time**. After a short while most people feel the touch **on the rubber hand**, and it seems to be theirs.

- Strokes **out of step**: the effect mostly goes.
- Hand in an **impossible position**: it goes too.
- On the scanner: activity in the **premotor** and the **intraparietal** cortex, where sight, touch and position meet.

So the feeling of "mine" is also a best guess, made from signals that fit together.

A warning from 2020: people who respond strongly to **suggestion** also report a stronger rubber hand. Part of the effect may be expectation. Ask whether a study tested for it.`, q: {q: 'Which change weakens the illusion most clearly?', o: ['Brush strokes at different times', 'A softer brush on both hands', 'A longer time with equal strokes', 'A rubber hand of the same size'], a: 'Brush strokes at different times', w: 'Sight and touch must agree in time. Otherwise the brain keeps them apart.'}},
  {h: 'Where am I?', v: {f: 'vt-labyrinth', cap: 'The balance organ of the inner ear. Its signal helps to tell you where you are.'}, p: `In 2002 surgeons in Switzerland tested the brain of an awake patient with epilepsy. When they stimulated the **right angular gyrus** she said that she saw herself lying in bed, from above. They could repeat it.

The idea: at the **temporoparietal junction** sight, touch and **balance** are joined into one place for "I". If they do not match, the place can slip.

The same feeling is known in:
- seizures and migraine,
- falling asleep and sleep paralysis,
- ketamine, and danger to life.

What does it show? The experience is **real as an experience**, and it can be made with a small current. It is not evidence that anything left the body.

! Do not laugh at it. Ask about jerks, loss of time and headaches: repeated attacks deserve an EEG.`, q: {q: 'Which signals are joined at the temporoparietal junction?', o: ['Sight, touch and balance', 'Smell, taste and hunger', 'Speech, reading and writing', 'Pulse, pressure and sugar'], a: 'Sight, touch and balance', w: 'A mismatch between them can move the felt position of the self.'}},
  {h: 'Did I decide this?', v: {f: 'cs-n400', cap: 'An average, aligned to an event. Averaging can also create shapes, as the critics of Libet say.'}, p: `In 1983 Benjamin Libet asked people to move a finger when they liked and to note the time of the urge. On average:

- The **readiness potential**, a slow rise over the motor areas, began about **550 ms** before the movement.
- The felt **urge** came about **200 ms** before it.

So did the brain decide before the person did? Many books say so. In 2012 Schurger, Sitt and Dehaene gave another reading. Brain activity always drifts up and down. If you have a weak wish to move, the movement comes when a random drift happens to be high. Then you average many trials, all aligned to the movement, and a slow rise **appears**. It is not a decision.

Also: noting the time of an urge is hard, and moving a finger for no reason is not like choosing a job. The experiment does **not** settle the question of free will.`, q: {q: 'What is the readiness potential in the view of Schurger?', o: ['Random drift made visible by averaging', 'A hidden decision of the brain stem', 'A wave made by the finger muscle', 'Proof that there is no free will'], a: 'Random drift made visible by averaging', w: 'The real commitment to move would come later, close to the felt urge.'}},
  {h: 'When the self does not know', v: {f: 'sl-fnd-fmri', cap: 'Functional tremor or jerks: areas that join intention and movement worked differently in a group of patients.'}, p: `**Anosognosia**: after a right-sided stroke a patient cannot move the left arm and says "I can move it well". It is common early: about **one in three** patients with paralysis in the first days of one study, and about half as many after a week. In a well-known study the damage lay in the **premotor** areas that plan movement. Perhaps the plan is felt and the missing movement is not noticed.

**Depersonalisation**: "I watch my life like a film." Insight is kept. It is frequent in panic and after trauma.

**Ego dissolution**: under psilocybin or LSD the border between self and world fades, yet people report a strong experience. See [[lecture 9::course.html#consc/9]].

! Do not argue with a patient who denies his paralysis. Protect him from falling, show the weakness gently, and tell the family that it is part of the stroke and not stubbornness.`}],
 k: ['Ownership, agency, place and story can each be lost alone.', 'The feeling of "mine" is a guess from sight, touch and position that fit together.', 'Stimulating the right angular gyrus can make a person see herself from above.', 'The readiness potential may be drift made visible by averaging, not a hidden decision.'],
 x: [{q: 'A patient says that the paralysed arm in his bed belongs to the nurse. This is a loss of', o: ['ownership', 'agency', 'story', 'attention only'], a: 'ownership', w: 'It is called somatoparaphrenia and is seen mostly after right-sided strokes.'},
  {q: 'Which sentence about the Libet experiment is fair?', o: ['A rise comes before the urge; its meaning is debated', 'It has proved that people never decide anything', 'It was never repeated by any other laboratory', 'The urge came before every brain signal'], a: 'A rise comes before the urge; its meaning is debated', w: 'The data hold. The reading is the problem.'},
  {q: 'What do ego dissolution and out-of-body experiences have in common?', o: ['Experience goes on with a changed self', 'Consciousness is absent in both', 'Both prove that the mind leaves the body', 'Both happen only during seizures'], a: 'Experience goes on with a changed self', w: 'This is why they are interesting: self and experience can come apart.'}],
 r: [['Blanke et al. Stimulating illusory own-body perceptions. Nature 2002', 'https://doi.org/10.1038/419269a'], ['Ehrsson et al. Touching a rubber hand. J Neurosci 2005', 'https://doi.org/10.1523/JNEUROSCI.0800-05.2005'], ['Lush et al. Trait phenomenological control predicts the rubber hand illusion. Nat Commun 2020', 'https://doi.org/10.1038/s41467-020-18591-6'], ['Schurger et al. An accumulator model for activity before self-initiated movement. PNAS 2012', 'https://doi.org/10.1073/pnas.1210467109'], ['Schurger et al. What is the readiness potential? Trends Cogn Sci 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8192467'], ['Berti et al. Shared cortical anatomy for motor awareness and motor control. Science 2005', 'https://doi.org/10.1126/science.1110625'], ['Vocat et al. Anosognosia for hemiplegia: a clinical-anatomical prospective study. Brain 2010', 'https://doi.org/10.1093/brain/awq297']]}
]});
window.COURSES.consc.units.push({n: 'Experiments on awareness', d: 'Same input, different experience: how the field looks for what makes the difference.', l: [
{t: 'Hide it or let two fight: masking and rivalry', m: 11, g: ['Explain the contrast method', 'Say what masking shows about the threshold of seeing', 'Say what rivalry shows, and why reports confuse it'],
 s: [
  {h: 'One trick behind a thousand studies', v: {lab: 'consc/maps/nets', s: 10, cap: 'The brain at the level of the visual cortex. Which of these areas change when only the experience changes?'}, p: `How do you study experience in a laboratory? Find two moments with the **same input** and a **different experience**. Then compare the brain. What differs is a candidate for a **neural correlate of consciousness**, NCC: the smallest set of brain events that is enough for one experience.

| Method | The eye gets | You see |
| **Masking** | A digit, then a pattern | Digit or nothing |
| **Rivalry** | Two pictures, one per eye | One, then the other |
| **Blink, blindness to change** | A clear picture | It, or not it |
| **Brain damage** | Light in a blind field | Nothing, or "something" |

Before you trust a difference, ask: is it the experience itself, something **before** it (luck, attention), or something **after** it (remembering, pressing a button)?`, q: {q: 'What is kept the same in the contrast method?', o: ['The input to the senses', 'The experience', 'The answer of the person', 'The activity of the brain'], a: 'The input to the senses', w: 'If the input changed as well, you could not tell which of the two made the brain differ.'}},
  {h: 'Masking: a gap of 50 milliseconds', v: {eeg: 'open', t: 2, win: 6, cap: 'Six seconds of waking EEG. The whole story of masking happens in a third of one second.'}, p: `A digit is shown for a moment. A pattern follows at the same place. If the gap is short, people see only the pattern. Let it grow, and at about **50 ms** the digit appears, and it does so quite **suddenly**.

Paris, 2007: the EEG was recorded at each gap.

1. Up to about **250 ms** the visual areas answer, whether the digit is seen or not. They work with something unseen.
2. After about **270 ms** comes a split. For seen digits a large, wide activity starts over frontal, parietal and temporal areas. For unseen digits it stays away.

The authors call this **ignition**. It is the main evidence for the global workspace.

Objection: seen digits are also **reported**. In tasks without report the late activity shrinks or is gone, see [[lecture 11::course.html#consc/11]].`, tool: {n: 'Try it: hide a number', d: '24 rounds on your own screen. Find your own gap.', h: 'lab.html#consc/self/mask'}, q: {q: 'What happens in the first 250 ms after an unseen digit?', o: ['The visual areas still process it', 'Nothing at all in the cortex', 'The frontal lobe ignites at once', 'The eyes close without notice'], a: 'The visual areas still process it', w: 'So activity in the visual cortex alone is not proof of seeing.'}},
  {h: 'How unseen is unseen?', v: {f: 'cs-n400', cap: 'Averaging shows small effects. But were the trials really unseen?'}, p: `Many studies say: "People saw nothing, yet they guessed right." There are two ways to check "nothing":

- **Ask**: "Did you see it?" Careful people say no even when they saw a little.
- **Force a choice** and count. If they are at chance, the signal did not get through at all.

These two often disagree. Is being right while saying "no" unconscious seeing, or just caution?

In 2015 a study let people **bet** on which of two moments they had judged better. People bet well: when they were right more often than chance, they also had a feeling for it. The authors found **no evidence** for seeing without awareness in that task.

So unconscious processing exists, but much of it is probably **smaller** than the older books say.`, q: {q: 'A person says "I saw nothing" but is right in 60 of 100 with two choices. What is a fair reading?', o: ['Some signal was used; awareness is not clear', 'This is proof of unconscious seeing', 'The person is lying about the task', 'This result is the same as pure chance'], a: 'Some signal was used; awareness is not clear', w: 'He may be careful with the word "see". A single yes-or-no question cannot decide it.'}},
  {h: 'Rivalry: two pictures, one experience', v: {f: 'os-field', cap: 'Signals of both eyes meet in the visual cortex. If they do not fit, they compete.'}, p: `Show a house to the left eye and a face to the right. You do not see a mixture. You see the house, then after some seconds the face, then the house. The eyes get **the same** all the time.

Monkeys were trained to report what they saw, while single cells were recorded:

- In the **early** visual areas only a **small part** of the cells followed the experience. Most followed the eye.
- In the **lower temporal lobe** almost **all** followed the experience.

So the closer to the temporal lobe, the nearer to what is seen. This does not make the temporal lobe the seat of consciousness. It shows where the **content** of vision is represented as you see it.`, tool: {n: 'Try it: the cube that turns', d: 'One drawing, two views. Measure how long each lasts.', h: 'lab.html#consc/self/cube'}, q: {q: 'In rivalry, cells of the lower temporal lobe mostly follow', o: ['what is seen', 'what is in the left eye', 'the light on the retina', 'the movement of the hand'], a: 'what is seen', w: 'In V1 most cells go on answering to the picture in the eye, also while it is not seen.'}},
  {h: 'The button problem', v: {lab: 'consc/maps/nets', s: 18, cap: 'Orange and pink: control and salience networks. Are they active for seeing, or for telling?'}, p: `When the picture in rivalry changes, the **frontal** lobe lights up in the scanner. Does it make the change?

In 2014 a group in Germany removed the button. They read the change from the **eyes**: the pupil and small following movements tell which picture is seen. Result: much of the frontal activity **went away**. What was left sat in the back of the brain.

Careful: critics answered that not all frontal areas went quiet, and that people who have nothing to do also pay less **attention**. So the study weakens the idea that the front makes the experience. It does not remove it.

The lesson for every paper: **what did the person have to do?** The same question decides half of the fights in the next part.`}],
 k: ['Keep the input the same, let the experience change, compare the brain.', 'In masking the digit appears at a gap of about 50 ms, and a wide late activity comes with it.', 'In rivalry early cells follow the eye, cells of the temporal lobe follow the experience.', 'Always ask whether a signal belongs to seeing or to telling.'],
 x: [{q: 'What does NCC mean?', o: ['The smallest brain events enough for an experience', 'Every brain event that comes before an experience', 'The part of the brain that is largest in humans', 'A score for patients who cannot give any answer'], a: 'The smallest brain events enough for an experience', w: 'It is a correlate. Why it goes with experience is a further question.'},
  {q: 'In a masking study the frontal activity is strong only for seen digits. Best next step?', o: ['Repeat it without any report', 'Conclude that it makes the seeing', 'Use a brighter digit for all', 'Record only from the frontal lobe'], a: 'Repeat it without any report', w: 'Seen digits were also named and remembered. That alone can explain the activity.'},
  {q: 'Why is rivalry useful?', o: ['The experience changes while the input does not', 'The input changes while the experience does not', 'Both eyes are closed during the experiment', 'It works only in people with brain damage'], a: 'The experience changes while the input does not', w: 'It is the cleanest form of the contrast method.'}],
 r: [['Del Cul et al. Brain dynamics underlying the nonlinear threshold for access to consciousness. PLoS Biol 2007', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1988856'], ['Sheinberg and Logothetis. The role of temporal cortical areas in perceptual organization. PNAS 1997', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC20383'], ['Frässle et al. Binocular rivalry: frontal activity relates to introspection and action. J Neurosci 2014', 'https://doi.org/10.1523/JNEUROSCI.4403-13.2014'], ['Peters and Lau. Human observers have optimal introspective access. eLife 2015', 'https://doi.org/10.7554/eLife.09651']]},

{t: 'Blindsight and neglect: two ways to lose half the world', m: 11, g: ['Tell hemianopia, blindsight and neglect apart', 'Explain the debate about blindsight', 'Examine for neglect at the bedside'],
 s: [
  {h: 'Seeing without seeing', v: {path: 'opt', cap: 'The visual pathway from the eye to the back of the brain. Damage at the end makes half of the field blind.'}, p: `When **V1** is destroyed on one side, the opposite half of the field is blind. In 1974 Lawrence Weiskrantz asked such a patient to **guess** anyway: where was the light? Was the line flat or upright? "D.B." said that he saw nothing, and guessed far better than chance. Weiskrantz named it **blindsight**.

What can be left in the blind field:
- pointing to a light,
- telling a **moving** from a still thing,
- reacting to an angry face,
- in rare cases walking around obstacles.

Only some patients have it, and mostly for strong and fast stimuli.`, q: {q: 'What must be damaged in classical blindsight?', o: ['V1, the primary visual cortex', 'The optic nerve', 'The frontal eye field', 'The lens of the eye'], a: 'V1, the primary visual cortex', w: 'With a cut optic nerve no signal reaches the brain at all, so nothing can be guessed.'}},
  {h: 'Which way in?', v: {g: 'deep', cap: 'The thalamus. Its visual part, the lateral geniculate, also sends a few fibres past V1.'}, p: `If V1 is gone, how does the signal reach the cortex? The **lateral geniculate nucleus** of the thalamus sends most fibres to V1, but a few go **straight to V5 / MT**, the area for movement.

In 2015 an Oxford group looked at this path with diffusion MRI. It was **there in all patients with blindsight**, and damaged or not to be found in those without. Two other candidate paths did not fit as well. In monkeys, blocking the geniculate takes the ability away.

This also has practical value. If some vision is left, training may help. Studies are small, and nobody can promise a patient that it will work.`, d: `A later Oxford study (2024) asked which damage goes with lost residual vision. V5 / MT seemed necessary, but some patients with an intact V5 / MT had none. Damage to the side of the optic radiation mattered most.`, q: {q: 'The path most closely linked with blindsight runs from', o: ['the lateral geniculate to V5 / MT', 'the optic chiasm to the frontal lobe', 'the cerebellum to the thalamus', 'the left V1 to the right V1'], a: 'the lateral geniculate to V5 / MT', w: 'This fits the fact that movement is what is best preserved.'}},
  {h: 'Is it really unconscious?', v: {f: 'cs-conn', cap: 'Visual areas are linked with each other and with other networks. One broken part does not silence all.'}, p: `Blindsight is the star witness for "processing without consciousness". In 2021 the philosopher Ian Phillips attacked it:

- Patients often say "I had a **feeling** that something moved".
- "I do not see it" may mean "this is nothing like normal seeing".
- So blindsight could be **very poor conscious vision**, with careful answers.

The defence: some patients insist on nothing at all, and still do well. Their performance can equal that of healthy people with weak stimuli, and the healthy say that they **see** them.

Both sides agree on this: V1 is **normally** needed for normal vision. Whether any visual experience is possible without it is open.

! In the clinic: "no vision in the left field" on perimetry means no **reported** vision. Ask also for movement, and ask "do you sometimes feel that something is there?"`, q: {q: 'What is the claim of Phillips?', o: ['Blindsight is poor but conscious vision', 'Blindsight patients are making it up', 'Blindsight needs an intact V1 to work', 'Blindsight is the same as neglect'], a: 'Blindsight is poor but conscious vision', w: 'He explains the "no" by caution: patients set a high bar for the word "see".'}},
  {h: 'Neglect: the eyes work, the side is gone', v: {lab: 'consc/maps/nets', s: 15, cap: 'The networks for attention. Neglect is most frequent and lasts longest after damage on the right.'}, p: `A man after a **right** parietal stroke eats only the right half of his plate. He shaves half his face. He does not **miss** the left side: for him nothing is lacking.

| | Hemianopia | Neglect |
| **Problem** | Vision | Attention and space |
| **Knows it?** | Often, and turns his head | Usually not |
| **Helps** | Look to the side | A loud cue on the left |

It reaches even the imagination. Two patients from Milan were asked to describe the cathedral square from memory. They left out the left side. Asked to imagine it from the **other end**, they named exactly the buildings that they had left out before.

Both can be present together. Then look for what changes with a cue.`, q: {q: 'A patient ignores the left. When you tap the left table edge and say "look here", he finds the objects. This points to', o: ['neglect', 'complete hemianopia', 'blindsight', 'a cut optic nerve'], a: 'neglect', w: 'A cue brings attention to the side. It cannot repair a missing field.'}},
  {h: 'What the neglected side still does', v: {f: 'os-lobes', cap: 'The parietal lobe joins space, touch and sight.'}, p: `In 1988 a patient with neglect was shown two drawings of a house. They were equal, but in one **flames** came out of the **left** side. She said the houses were the same. Asked where she would like to live, she usually chose the one **without** fire.

So something from the lost side had been used. Later tests were mixed, and some patients chose without a pattern.

At the bedside, two minutes:
1. **Two fingers at once**: he sees each alone, but only the right one when both move. This is **extinction**.
2. **Cross out lines** on a page. Left ones remain.
3. **Halve a line.** The mark is too far to the right.
4. Watch him eat, dress and read.

! Neglect is a strong reason for poor recovery and for falls. Put the bell and the water on the side he notices. Talk and train from the other side.`}],
 k: ['Blindsight: correct guesses in a field that is reported blind, after damage to V1.', 'It goes with an intact path from the lateral geniculate to V5 / MT.', 'Whether it is unconscious or very poor conscious vision is debated.', 'Neglect is a loss of attention to a side, not of the eyes, and the patient rarely knows it.'],
 x: [{q: 'Which patient knows best that something is missing?', o: ['The one with hemianopia', 'The one with neglect', 'The one with Anton syndrome', 'None of these patients'], a: 'The one with hemianopia', w: 'He learns to turn his head. In neglect and Anton syndrome the loss itself is not noticed.'},
  {q: 'Extinction means that', o: ['one of two stimuli is missed when both come', 'all stimuli on both sides are always missed', 'the patient forgets what he saw a day ago', 'the pupil does not react to light any more'], a: 'one of two stimuli is missed when both come', w: 'The two sides compete for attention, and the damaged side loses.'},
  {q: 'Why does blindsight matter for theories?', o: ['It may separate processing from experience', 'It shows that the eyes are not needed', 'It proves that V1 makes consciousness', 'It shows that guessing is always right'], a: 'It may separate processing from experience', w: 'If the critics are right, it is less of a separation than was thought.'}],
 r: [['Ajina et al. Human blindsight is mediated by an intact geniculo-extrastriate pathway. eLife 2015', 'https://doi.org/10.7554/eLife.08935'], ['Ajina and Bridge. Blindsight and unconscious vision. Neuroscientist 2016', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5493986'], ['Phillips. Blindsight is qualitatively degraded conscious vision. Psychol Rev 2021', 'https://doi.org/10.1037/rev0000254'], ['Michel and Lau. Is blindsight possible under signal detection theory? Answer to Phillips. 2021', 'https://philarchive.org/archive/MICIBP'], ['Marshall and Halligan. Blindsight and insight in visuo-spatial neglect. Nature 1988', 'https://doi.org/10.1038/336766a0'], ['Bisiach and Luzzatti. Unilateral neglect of representational space. Cortex 1978', 'https://doi.org/10.1016/S0010-9452(78)80016-1']]},

{t: 'Split brain, and the problem of reports', m: 11, g: ['Describe the classical split-brain result', 'Explain what was found in 2017 and why it is debated', 'Use the idea of confidence to test a report'],
 s: [
  {h: 'Cutting the bridge', v: {lab: 'consc/maps/nets', s: 12, v: 1, cap: 'Side view at the midline. The pale arch in the middle is the corpus callosum, the great bridge between the halves.'}, p: `About 200 million fibres join the two halves of the brain. In very severe epilepsy surgeons sometimes cut this bridge, the **corpus callosum**, so that a seizure cannot cross and cause a fall.

Afterwards the patients seem **normal**. They walk, talk, and feel like one person. The effect comes out only in a special test, made by Roger Sperry and Michael Gazzaniga from the 1960s on:

1. The patient looks at a point.
2. A picture is flashed for a moment on **one side** only.
3. So only the **opposite** half of the brain gets it.

Speech sits in the **left** half in most people. So a picture on the left side goes to the half that cannot speak.`, q: {q: 'A picture is flashed on the left of the fixation point. Which half of the brain gets it first?', o: ['The right', 'The left', 'Both at once', 'Neither of them'], a: 'The right', w: 'Each half of the field goes to the opposite hemisphere.'}},
  {h: 'The classical story', v: {f: 'os-field', cap: 'Left field to right hemisphere. Without the bridge, the result does not reach the speaking side.'}, p: `A spoon is flashed on the left. "What did you see?" "Nothing." But the **left hand**, led by the right half, feels behind a screen and picks the spoon.

The left half even **explains** things it did not cause. The right half saw a snow scene, and the left hand chose a shovel. Asked why, the patient said that the shovel was for cleaning the chicken shed: the left half had seen a chicken claw. Gazzaniga calls this the **interpreter**.

Two lessons:
- There may be **two** streams of processing in one head.
- A confident explanation can be **invented**, honestly and at once. Healthy people do it too.`, q: {q: 'What does the "interpreter" show?', o: ['Honest people can invent reasons', 'The right half can talk as well', 'Patients like to play with doctors', 'Snow is stored in the left half'], a: 'Honest people can invent reasons', w: 'The reason fits what the speaking half knows. It is not a lie.'}},
  {h: 'Two minds, or one?', v: {f: 'cs-conn', cap: 'Links within and between networks, measured in healthy people. Cutting the callosum removes most links between the halves, not all.'}, p: `In **2017** Yair Pinto and others tested **two** patients with a fully cut callosum again. They found:

- The patients could **not compare** pictures on the left with pictures on the right. Seeing was divided, as the books say.
- But they could say **that** and **where** something had appeared, anywhere in the field, and answer with **either hand or in words**.

Title of the paper: divided perception but **undivided consciousness**.

Others disagree. Other paths remain below the cortex. One half can give the other a hint, with the eyes or a small movement. And two patients, decades after surgery, are few. In **2020** supporters and critics wrote a paper together: the answer may not be a simple "one" or "two", and the few living patients should be tested soon.`, q: {q: 'What could the two patients of 2017 not do?', o: ['Compare the left with the right picture', 'Say where a picture had appeared', 'Answer with the left hand', 'Say that a picture had appeared'], a: 'Compare the left with the right picture', w: 'For that the two pictures would have to come together.'}},
  {h: 'What is a report worth?', v: {eeg: 'rem', t: 0, win: 10, cap: 'REM sleep. We know about dreams only because people wake up and tell.'}, p: `All experiments of this course lean on reports. A report can fail in both directions:

- **Experience without report**: locked-in, aphasia, a silent right hemisphere, a forgotten dream, a baby.
- **Report without that experience**: invented reasons, suggestion, the wish to please.

Four answers of the field:
1. **Better reports**: a scale with steps, such as "nothing, a glimpse, almost clear, clear".
2. **Confidence**: ask "how sure are you?" If sureness goes up when people are right, they have access to their own seeing. This is **metacognition**.
3. **No report**: read the experience from the eyes, or ask only later.
4. **Report of the brain**: give an order and look for the answer in the EEG or MRI, as in hidden awareness.`, q: {q: 'A patient is right in 70% but equally "sure" when right and when wrong. What is poor?', o: ['Metacognition', 'Eyesight', 'Working memory', 'Arousal'], a: 'Metacognition', w: 'The seeing works, the knowledge about the seeing does not.'}},
  {h: 'Three questions for any paper', v: {f: 'cs-n400', cap: 'A clean result. But what did the person have to do while it was recorded?'}, p: `Before you believe "area X makes consciousness", ask:

1. **Same input?** Or was the seen picture also brighter or longer?
2. **Same task?** Or did the person report, decide and remember only the seen ones?
3. **Enough, or only needed?** Without the heart there is no consciousness, and still the heart does not see.

! The same three questions help with patients. An unresponsive patient: does the **input** arrive (hearing, sight)? Can he do the **task** (language, strength, waking)? Only then does silence say something about **experience**.

With these tools you can now read the theories.`}],
 k: ['After cutting the callosum, a picture on the left may not reach speech, while the left hand still knows it.', 'The speaking half invents reasons honestly.', 'The tests of 2017 suggest divided seeing but one person. This is debated, with only two patients.', 'Ask of every study: same input, same task, needed or enough?'],
 x: [{q: 'Why do split-brain patients seem normal in daily life?', o: ['They move the eyes, so both halves get the picture', 'The callosum grows together again after a few days', 'The right half learns to speak in the first week', 'The operation leaves the whole bridge in place'], a: 'They move the eyes, so both halves get the picture', w: 'Sounds, gestures and lower pathways help too. Only a short flash on one side keeps them apart.'},
  {q: 'Which is an example of experience without report?', o: ['Locked-in syndrome', 'Anton syndrome', 'Invented reasons', 'Coma'], a: 'Locked-in syndrome', w: 'The person is fully conscious and may only move the eyes up and down.'},
  {q: '"Activity in area X is needed for seeing red, so X makes the experience." What is wrong?', o: ['Needed does not mean enough', 'Red is not a real colour', 'Areas are never needed for anything', 'Experience cannot be reported'], a: 'Needed does not mean enough', w: 'The eye is needed too, and nobody says that the eye has the experience.'}],
 r: [['Pinto et al. Split brain: divided perception but undivided consciousness. Brain 2017', 'https://doi.org/10.1093/brain/aww358'], ['de Haan et al. Split-brain: what we know now. Neuropsychol Rev 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7305066'], ['Gazzaniga. Forty-five years of split-brain research. Nat Rev Neurosci 2005', 'https://doi.org/10.1038/nrn1723'], ['Fleming and Lau. How to measure metacognition. Front Hum Neurosci 2014', 'https://doi.org/10.3389/fnhum.2014.00443']]}
]});
window.COURSES.consc.units.push({n: 'The theories', d: 'Five serious answers, their best evidence, their worst problem. None has won.', l: [
{t: 'The global workspace: consciousness as broadcast', m: 10, g: ['Explain the workspace idea and ignition', 'Name its best evidence', 'Say what the large test of 2025 did to it'],
 s: [
  {h: 'The idea', v: {lab: 'consc/maps/nets', s: 18, cap: 'Orange: control network in the frontal and parietal lobes. The workspace theory puts much weight on such widely linked areas.'}, p: `Your brain has many specialists: one for faces, one for words, one for the next step. They work in parallel and mostly **without** you.

In 1988 Bernard Baars compared the mind to a **theatre**. Much happens behind the stage. Only what stands in the light is shown to the whole house.

The brain version is by Stanislas Dehaene and Jean-Pierre Changeux, the **global neuronal workspace**:
- Long fibres link distant parts of the cortex.
- One content wins and is **broadcast** to all specialists.
- Now you can name it, remember it, and act on it. **This being available is consciousness.**

So consciousness is not a place. It is a kind of sharing.`, q: {q: 'In this theory a content becomes conscious when it is', o: ['made available to many systems at once', 'processed by the visual cortex alone', 'stored in the hippocampus for years', 'strong enough to move the eyes'], a: 'made available to many systems at once', w: 'Broadcast is the key word.'}},
  {h: 'Ignition', v: {eeg: 'open', t: 2, win: 6, cap: 'Waking EEG. The theory expects a sudden, wide change about 300 ms after a stimulus that is seen.'}, p: `A weak signal dies in the visual areas. A strong one crosses a border and then **keeps itself alive**, in frontal, parietal and temporal areas together. The step is sudden, like a fire that catches. This is **ignition**.

Evidence:
1. **Masking**: at about 50 ms the digit is suddenly seen, and wide late activity begins.
2. **Attentional blink**: only one content at a time holds the stage.
3. **Single cells in people** with electrodes: cells in the temporal lobe fire strongly and long only when the picture is seen.
4. **Anaesthesia and coma**: long-distance sharing breaks down, while the first sensory areas still answer.

It explains why consciousness is **limited** to few things and why it is **useful**.`, q: {q: 'Which finding fits best with ignition?', o: ['A sudden jump from unseen to seen', 'A slow growth with each millisecond', 'The same activity for seen and unseen', 'Activity in the primary visual area only'], a: 'A sudden jump from unseen to seen', w: 'All or nothing is what the theory expects at the border.'}},
  {h: 'The best objection', v: {f: 'cs-n400', cap: 'Late waves are the home ground of this theory. But is late activity the seeing, or the work after seeing?'}, p: `**Report.** In nearly all these studies people had to tell what they saw. When they only look, the late P3b wave can vanish although they see clearly.

**Access is not experience.** Ned Block says that the theory explains how contents are **used**, and not why they **feel** like something. Its supporters answer that there is nothing more to explain.

**Frontal damage.** Large frontal lesions change a person deeply, yet most of these patients are plainly conscious. Supporters answer that the workspace is wide and that no patient has lost all of it.`, q: {q: 'What does Block criticise?', o: ['That use is explained but not the feeling', 'That the brain has no long fibres at all', 'That EEG cannot be measured in people', 'That masking works only in monkeys'], a: 'That use is explained but not the feeling', w: 'This is the difference between access and phenomenal consciousness.'}},
  {h: 'The large test of 2025', v: {lab: 'consc/maps/nets', s: 11, cap: 'Purple: visual areas at the back. Orange: control areas in front. The two theories bet on different ends.'}, p: `Supporters of two rival theories wrote down **before** the experiment what each expects. Neutral teams then measured **256 people** with fMRI, MEG and electrodes inside the skull. People looked at clear pictures for 0.5, 1 or 1.5 seconds.

| Prediction of the workspace | Result |
| The content can be read in the **frontal** cortex | Partly: the type of object yes, other features hardly |
| Ignition at the **start and the end** of a picture | At the start yes, at the end generally **not** |
| Frontal and visual areas **synchronise** | Yes, for some measures |

The theory said that the frontal lobe must update when the picture goes away. This was mostly missing. The group calls it a real challenge. Supporters answer that the end of a picture was perhaps not noticed as an event of its own.

The rival did not win either: see the next lecture.`, d: `Such a project is called an **adversarial collaboration**. Its value: nobody can change the prediction after seeing the result. The paper is in Nature, June 2025, and free to read. Look at Figure 1 first: it shows the predictions of both sides.`, q: {q: 'What was the main problem for the workspace theory?', o: ['No general ignition at the end of the picture', 'No activity in the visual areas', 'People did not see the pictures', 'The frontal cortex held no content at all'], a: 'No general ignition at the end of the picture', w: 'Some content, such as the type of object, could be read in the frontal cortex.'}},
  {h: 'What it says about patients', v: {f: 'cs-prop', cap: 'Loss of answers under propofol. The theory expects that wide sharing breaks down here.'}, p: `- **Unresponsive patient**: look for long-distance sharing. The global effect of the sound test and information shared between areas were built on this idea.
- **Absence of a marker** proves little. Attention, hearing and language are needed as well.
- **Newborn**: late slow waves exist from a few months of age on. Supporters read them as a slow ignition.

! Use the tests and not the theory. A test that separates patients is useful, also if the theory behind it turns out to be wrong.`, tool: {n: 'Compare it with another theory', d: 'Idea, place, time, evidence, objection, side by side.', h: 'lab.html#consc/theory/gnw'}}],
 k: ['Conscious is what is broadcast to many systems and can be used.', 'Ignition: a sudden, self-sustaining, wide activity from about 300 ms.', 'Best evidence: masking and blink. Best objection: reports cause much of the late activity.', 'In the test of 2025 the frontal update at the end of the picture was mostly missing.'],
 x: [{q: 'Which result would hurt the workspace theory most?', o: ['Clear seeing without any wide late activity', 'A seen digit with wide late activity', 'An unseen digit that stays in visual areas', 'Loss of sharing in deep anaesthesia'], a: 'Clear seeing without any wide late activity', w: 'This is why no-report studies matter so much here.'},
  {q: 'What is the gain of an adversarial collaboration?', o: ['Predictions are fixed before the data', 'Only one theory has to be tested', 'Fewer people have to be measured', 'The results can stay secret'], a: 'Predictions are fixed before the data', w: 'Both camps sign what would count against them.'},
  {q: 'A patient with large frontal lesions talks and sees. A supporter of the workspace would say', o: ['enough of the network is left', 'she is not conscious at all', 'the frontal lobe is never needed', 'the lesion is in the wrong half'], a: 'enough of the network is left', w: 'Critics reply that this makes the theory hard to test with lesions.'}],
 r: [['Cogitate Consortium. Adversarial testing of global neuronal workspace and integrated information theories. Nature 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12137136'], ['Mashour et al. Conscious processing and the global neuronal workspace hypothesis. Neuron 2020', 'https://doi.org/10.1016/j.neuron.2020.01.026'], ['Del Cul et al. Nonlinear threshold for access to consciousness. PLoS Biol 2007', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1988856'], ['Seth and Bayne. Theories of consciousness. Nat Rev Neurosci 2022', 'https://doi.org/10.1038/s41583-022-00587-4']]},

{t: 'Integrated information: consciousness as structure', m: 11, g: ['Explain the idea of integrated information without formulas', 'Say why the cerebellum matters here', 'Describe the quarrel about this theory fairly'],
 s: [
  {h: 'Start from the other end', v: {lab: 'consc/maps/nets', s: 12, v: 1, cap: 'Side view. The theory expects the core of consciousness mainly at the back: the posterior hot zone.'}, p: `Most theories start with the brain and look for consciousness. **Integrated information theory** (IIT), by Giulio Tononi since 2004, starts with **experience** and asks what any system must be like to have it.

It lists what is true of every experience, for example:
- It is **one**: you cannot see the left half of the page apart from the right half.
- It is **specific**: this one, and not one of countless others.
- It is **structured**: parts, places, relations.

Then it turns this round. A system is conscious if its parts act on each other so that the **whole** does more than the parts taken alone. The amount is called **phi**. More phi, more consciousness. No parts acting back on each other, no consciousness.`, q: {q: 'Where does the theory start?', o: ['From the features of experience', 'From the anatomy of the cortex', 'From the answers of patients', 'From the speed of nerve fibres'], a: 'From the features of experience', w: 'This is unusual, and both the charm and the weak point of the theory.'}},
  {h: 'Two halves of the word', v: {f: 'cs-conn', cap: 'Blocks are specialised groups. Bridges between them join the whole. The theory needs both.'}, p: `- **Information**: the system has many possible states, and being in this one rules out the others. A lamp that is only on or off has very little.
- **Integration**: the parts depend on each other. A camera has millions of points, but each point ignores the next one. Cut it in two and nothing is lost.

The brain in deep sleep has many cells, but they all do the same at the same time: integration without information. A million separate lamps: information without integration.

This pair gave medicine the **PCI**, the echo test of [[lecture 14::course.html#consc/14]]. Note that PCI is **inspired** by the theory. It does not measure phi. For a real brain phi cannot be calculated: the number of ways to cut the system is far too large.`, q: {q: 'Why is a camera chip with millions of points not conscious in this theory?', o: ['Its points do not act on each other', 'It has too few points to see well', 'It is made of silicon and not of cells', 'It has no lens that can be moved'], a: 'Its points do not act on each other', w: 'Material does not matter in this theory. Causal structure does.'}},
  {h: 'The best evidence', v: {f: 'os-cblreg', cap: 'The cerebellum. Most of the nerve cells of the brain are here, and yet it does not seem to be needed for experience.'}, p: `**The cerebellum puzzle.** It holds about **four fifths** of all nerve cells of the brain. Yet people with large cerebellar damage, and a few born nearly without one, are conscious. Why? Its circuits are many parallel lines that hardly talk to each other. High number, low integration. The theory explains this in one step, and others find it harder.

**Sleep and anaesthesia.** The echo becomes simple when consciousness goes, and stays rich in dreams.

**The back of the brain.** Many dream studies and lesions point to the parietal, temporal and occipital cortex, more than to the front.

Careful: all three also fit with other theories.`, q: {q: 'Why does the theory say that the cerebellum adds little?', o: ['Its many circuits hardly act on each other', 'It has very few cells for its size', 'It lies too far away from the eyes', 'It works only during sleep'], a: 'Its many circuits hardly act on each other', w: 'The number of cells alone does not count.'}},
  {h: 'The best objections', v: {lab: 'consc/maps/nets', s: 13, cap: 'The large test looked for steady synchrony inside the back of the brain and did not find it.'}, p: `1. **The large test of 2025.** The theory expected that areas at the back stay **synchronised** as long as the picture is there. This was **not found**. Content did stay readable at the back for the whole time, which fits.
2. **Strange results.** A simple, large grid of parts that act on each other would be conscious, even if it does nothing clever. Supporters accept this. Critics see it as proof that something is wrong.
3. **The unfolding argument.** For each network with loops one can build one without loops that does **exactly the same**. The theory calls the first conscious and the second not. But no behaviour could ever show the difference. So can it be tested?`, q: {q: 'What was not found in 2025 that this theory had expected?', o: ['Lasting synchrony within the back of the brain', 'Any readable content in the visual areas', 'Any activity after the start of a picture', 'Signals from electrodes inside the skull'], a: 'Lasting synchrony within the back of the brain', w: 'The content itself could be read there for as long as the picture was shown.'}},
  {h: 'The quarrel', v: {eeg: 's3', t: 0, win: 10, cap: 'Deep sleep: many cells, one rhythm. A case in which the idea works well.'}, p: `In September 2023 **124** researchers signed an open letter that called the theory **pseudoscience**. They objected to news reports which named it a leading and tested theory, and to its consequences for questions such as organoids, coma and the unborn child.

Many others, also some who do not believe the theory, called the letter unfair: a theory can be wrong or hard to test without being fake. In 2025 both sides published their reasons in **Nature Neuroscience**.

How to hold it: separate **three** things.
- The **measure** PCI: useful in patients, whatever happens to the theory.
- The **brain claims**: testable, partly challenged.
- The **core claim** that experience **is** integrated information: may not be testable at all.`, tool: {n: 'Compare it with another theory', d: 'Put it next to the workspace.', h: 'lab.html#consc/theory/iit'}}],
 k: ['IIT starts from experience: it is one, specific and structured.', 'Conscious means: the whole acts on itself more than its parts do. The amount is phi.', 'Best evidence: the cerebellum and the echo of TMS. Phi itself cannot be calculated for a brain.', 'The expected lasting synchrony at the back was not found in 2025.'],
 x: [{q: 'A new study shows that PCI finds hidden awareness well. Does this prove IIT?', o: ['No, other theories expect it too', 'Yes, because PCI is the same as phi', 'Yes, because PCI uses magnetic pulses', 'No, since PCI works only in animals'], a: 'No, other theories expect it too', w: 'The workspace and re-entry also expect rich echoes in a conscious brain.'},
  {q: 'Which system has information but hardly any integration?', o: ['A million lamps without links', 'The cortex during a seizure', 'The cortex in deep sleep', 'A single lamp'], a: 'A million lamps without links', w: 'Each lamp adds states, but none of them affects another.'},
  {q: 'What is a fair sentence about the letter of 2023?', o: ['It was a dispute about whether the theory can be tested', 'It showed by experiment that the theory is wrong', 'It was signed by all researchers of the field', 'It was about a medicine against coma'], a: 'It was a dispute about whether the theory can be tested', w: 'No new data were in the letter.'}],
 r: [['Albantakis et al. Integrated information theory 4.0. PLoS Comput Biol 2023', 'https://doi.org/10.1371/journal.pcbi.1011465'], ['Cogitate Consortium. Nature 2025', 'https://doi.org/10.1038/s41586-025-08888-1'], ['IIT-Concerned et al. What makes a theory of consciousness unscientific? Nat Neurosci 2025', 'https://doi.org/10.1038/s41593-025-01881-x'], ['Doerig et al. The unfolding argument. Conscious Cogn 2019', 'https://doi.org/10.1016/j.concog.2019.04.002'], ['Consciousness theory slammed as pseudoscience. Nature News 2023', 'https://www.nature.com/articles/d41586-023-02971-1']]},

{t: 'Higher-order theories: knowing that you see', m: 10, g: ['Explain first-order and higher-order states', 'Connect the theory with confidence and blindsight', 'Judge the frontal lesion evidence'],
 s: [
  {h: 'A state about a state', v: {lab: 'consc/maps/nets', s: 15, v: 1, cap: 'Side view. These theories look to the front: areas that could hold a state about what the back is doing.'}, p: `Your visual cortex can represent a red apple while you do not see it, as in masking. What is added when you do see it? David Rosenthal answers: another state, **about** the first one. Something in you represents: **"I am seeing red"**.

- **First-order** state: about the world. Apple, red.
- **Higher-order** state: about the first state. "I see it."

You do not notice the higher state. It is not inner speech and not thinking hard. Without it, the first state works in the dark.

Hakwan Lau gives a brain version: a system, probably in the **prefrontal** cortex, decides whether a signal at the back is **real seeing**, imagination, or noise. If it says "real", you experience it.`, q: {q: 'Which is a higher-order state?', o: ['"I am seeing something red"', '"The apple is red"', '"The apple lies on the table"', '"Red light has a long wavelength"'], a: '"I am seeing something red"', w: 'It is about your own state and not about the apple.'}},
  {h: 'Evidence: same performance, different experience', v: {path: 'opt', cap: 'In blindsight a signal still gets in by another way. What is missing, says this theory, is the knowledge of it.'}, p: `The strongest design keeps **performance** equal and lets only the **feeling of seeing** differ.

- **Blindsight**: right answers, no feeling of seeing. First order works, the higher order does not.
- **2006, Lau and Passingham**: two kinds of masking gave the **same** number of correct answers. But people said "I saw it" more often in one of them. The difference in the brain lay in the left **prefrontal** cortex.
- **2014, Fleming**: patients with damage to the **front end** of the frontal lobe judged pictures as well as others. But their **confidence** fitted their answers much less, by about half. For memory it was normal.

So knowing that you see and seeing can come apart.`, q: {q: 'Why is equal performance so important here?', o: ['The difference is then not just a stronger signal', 'People like experiments in which they do well', 'The scanner works only with equal performance', 'It makes the experiment shorter'], a: 'The difference is then not just a stronger signal', w: 'If people also did better in the "seen" condition, more signal would explain everything.'}},
  {h: 'The best objections', v: {f: 'dm-ftdmri', cap: 'Shrinkage of the frontal and temporal lobes in dementia. Behaviour and insight change, but the patient still sees.'}, p: `- **Lesions.** If the front were needed for experience, large frontal lesions should make people **blind**. They do not. Supporters: the lesions were seldom complete on both sides, and nobody had asked carefully **how** these patients see.
- **Babies and animals.** Does a newborn represent its own states? If not, the theory would say that it feels nothing. Supporters answer that the higher state can be simple.
- **Dreams.** In REM sleep much of the frontal cortex is less active, and dreams are vivid.
- **Confidence is not experience.** The 2014 patients doubted their seeing. Nobody showed that they **saw** less.`, q: {q: 'Large frontal lesions without blindness are', o: ['a problem for the theory, but not a final one', 'proof that the theory has been correct', 'of no interest for any theory of seeing', 'a sign that the patients do not tell the truth'], a: 'a problem for the theory, but not a final one', w: 'Small effects need careful measurement, and most old reports did not do this.'}},
  {h: 'What it explains well', v: {f: 'cs-prop', cap: 'The theory says less about states such as anaesthesia, and more about single contents.'}, p: `- **Hallucination**: an inner picture is wrongly stamped "real".
- **Imagination**: the same visual areas work, the stamp says "made by me". So you do not confuse the two. Usually.
- **Anton syndrome**: no first-order signal, but the stamp says "I see".
- **Feeling of a rich scene**: the higher system says "all is there", also when the details are missing.

This last point is special. In some versions you can have an experience of something that is represented **nowhere** at the lower level. Critics find this absurd. Supporters say: a hallucination is exactly this.`, q: {q: 'How does the theory explain Anton syndrome?', o: ['A wrong higher-order state without input', 'A healthy visual cortex with closed eyes', 'A missing connection to the spinal cord', 'A very strong signal from both eyes'], a: 'A wrong higher-order state without input', w: 'The patient has the knowledge "I see" and nothing behind it.'}},
  {h: 'At the bedside', v: {f: 'sl-fnd-fmri', cap: 'The brain also judges which movements are its own. In functional disorders this judgement can fail.'}, p: `The idea of a **judge** inside is useful in the clinic, also if the full theory is wrong:

- **Loss of insight** in dementia or after stroke: the function fails **and** the judge fails.
- **Functional seizures or movements**: the movement is made, the stamp "mine" is missing.
- **Testing**: after each answer ask "how sure are you?" Two patients with the same score can differ greatly in knowing their own errors. The one who does not know is in more danger, for example when driving.

! Ask about confidence and compare it with the truth. It takes ten seconds and tells you whether the patient can look after himself.`, tool: {n: 'Compare it with another theory', d: 'Put it next to re-entry, its opposite in place.', h: 'lab.html#consc/theory/hot'}}],
 k: ['A state is conscious when you represent yourself as being in it.', 'Best evidence: the same performance with a different feeling of seeing, and damage that hurts confidence alone.', 'Best objection: large frontal lesions do not make people blind.', 'Practical use: compare confidence with the truth.'],
 x: [{q: 'Which experiment tests this theory best?', o: ['Equal performance, different feeling of seeing', 'Bright against dark pictures of the same face', 'Open against closed eyes in a quiet room', 'Waking against coma after an injury'], a: 'Equal performance, different feeling of seeing', w: 'Only then the knowledge of the state differs and not the strength of the signal.'},
  {q: 'A person sees a face in an empty room and is sure that it is real. In this theory', o: ['the judge has stamped it "real" wrongly', 'the eye has sent the picture of a face', 'the frontal lobe has stopped working', 'the person has no consciousness'], a: 'the judge has stamped it "real" wrongly', w: 'This part of the theory is called reality monitoring.'},
  {q: 'What did the damage at the front end of the frontal lobe change in 2014?', o: ['How well confidence fitted the answers', 'How well the pictures were told apart', 'The memory for lists of words', 'The size of the blind field'], a: 'How well confidence fitted the answers', w: 'Seeing was as good as in others, and confidence about memory was normal.'}],
 r: [['Lau and Rosenthal. Empirical support for higher-order theories. Trends Cogn Sci 2011', 'https://doi.org/10.1016/j.tics.2011.05.009'], ['Lau and Passingham. Relative blindsight in normal observers. PNAS 2006', 'https://doi.org/10.1073/pnas.0607716103'], ['Fleming et al. Domain-specific impairment in metacognitive accuracy. Brain 2014', 'https://doi.org/10.1093/brain/awu221'], ['Odegaard, Knight and Lau. Should a few null findings falsify prefrontal theories? J Neurosci 2017', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5628405'], ['Kozuch. A legion of lesions. Erkenntnis 2023', 'https://philarchive.org/archive/KOZALO']]},

{t: 'Re-entry and prediction: two more answers', m: 10, g: ['Explain the re-entry theory and its stages', 'Explain the "controlled hallucination"', 'Say how each could be shown wrong'],
 s: [
  {h: 'Re-entry: it is enough when the signal comes back', v: {lab: 'consc/maps/nets', s: 11, cap: 'Purple: the visual areas. For re-entry theory, the exchange within them is already experience.'}, p: `Victor Lamme's **recurrent processing theory** is the simplest of all. It has four stages:

| | Only upwards | Up and back |
| **Visual areas only** | 1. Unconscious | 3. **Experience**, without report |
| **With frontal areas** | 2. Unconscious, but can guide action | 4. Experience **and** report |

The step that matters is **3**: local loops in the back of the brain. Attention, working memory and words come afterwards and are not needed.

So this theory is the opposite of the workspace: you can have an experience that you **cannot** report, because it never reached the front.`, q: {q: 'Where do the workspace and re-entry disagree most?', o: ['About stage 3, loops in the visual areas only', 'About stage 1, the first fast sweep upwards', 'About stage 4, loops with the frontal areas', 'About the blind spot of the eye'], a: 'About stage 3, loops in the visual areas only', w: 'Re-entry calls it experience. The workspace calls it preconscious: ready, but not yet conscious.'}},
  {h: 'Evidence and objection', v: {f: 'cs-n400', cap: 'Early negative waves against late positive ones: which belongs to seeing?'}, p: `**For it**
- A pulse on V1 that arrives **late**, when the way back should use it, removes the seen movement.
- Masking and light anaesthesia disturb the **way back** first. The first sweep survives.
- The **awareness negativity**, near 200 ms at the back of the head, remains when nobody has to report.

**Against it**
- How can we **know** that stage 3 is experienced if nobody can report it?
- Loops exist everywhere, also in animals with very small brains, and in areas that seem silent. Which loops count?
- It is a theory of **seeing**. It says little about the self, thought, or whole states such as coma.`, q: {q: 'What is the basic problem in proving stage 3?', o: ['The person cannot tell us about it', 'The visual areas cannot be recorded', 'There are no fibres for the way back', 'It happens only under anaesthesia'], a: 'The person cannot tell us about it', w: 'The theory accepts experience without report. But science usually starts with reports.'}},
  {h: 'Prediction: a controlled hallucination', v: {f: 'ha-draw-aura', cap: 'Zigzag lines without any light in the eye. The brain can make vivid vision from the inside.'}, p: `You met predictive processing in [[lecture 15::course.html#consc/15]]: the brain guesses and corrects the guess. Karl Friston, Andy Clark and Anil Seth apply it to consciousness.

Seth's phrase: perception is a **controlled hallucination**. The content comes from inside. The world **controls** it through the errors.

His second step is the **body**. The brain also guesses the state of heart, lungs and gut, in order to keep you alive. **Emotion** is how these guesses feel. The deepest layer of the **self** is the prediction of one's own living body.

So for Seth consciousness belongs to **living** things that must regulate themselves, more than to clever ones.`, q: {q: 'What makes the hallucination "controlled"?', o: ['Errors from the senses correct the guess', 'The person can stop it at any time', 'A medicine keeps it at a low level', 'The frontal lobe switches it on'], a: 'Errors from the senses correct the guess', w: 'Without this correction we call it a hallucination in the usual sense.'}},
  {h: 'Evidence and objection', v: {lab: 'consc/maps/nets', s: 12, cap: 'The insula, deep at the side, in pink. It receives the signals of the inner body.'}, p: `**For it**
- Illusions and the rubber hand follow the rules of good guessing.
- Expected things are often seen **sooner** than unexpected ones.
- Strong expectations can produce voices, more so in people who hear voices anyway.

**Against it**
- It is first of all a theory of how the brain **works**. Much unconscious processing uses prediction too, and even a thermostat corrects an error. Which predictions are **conscious**? Supporters give different answers.
- It bends easily to fit any result.

A project named **INTREPID** is now testing it against integrated information. In 2026 both camps published together what each one predicts. At the end of 2026 no final result could be found.`, q: {q: 'What is the main gap of predictive processing as a theory of consciousness?', o: ['It does not say clearly which predictions are conscious', 'It denies that the senses send any signals to the brain', 'It says that only the front of the brain can predict', 'It cannot explain any illusion of the healthy eye'], a: 'It does not say clearly which predictions are conscious', w: 'Most prediction in the brain and the body runs without experience.'}},
  {h: 'Side by side', v: {lab: 'consc/maps/nets', s: 17, cap: 'Front or back? The place is one of the few points on which the theories can be tested against each other.'}, p: `| Theory | Conscious is what is | Where, mainly |
| **Workspace** | broadcast | Front, side and long fibres |
| **Integrated information** | a whole that acts on itself | Back |
| **Higher-order** | known to the system itself | Front |
| **Re-entry** | looped back | Sensory areas, back |
| **Prediction** | the best guess, tied to the body | Whole hierarchy |

They do not even answer the **same question**. Re-entry and the workspace ask which **content** is conscious. Integrated information asks which **system** is conscious. Prediction asks why an experience has the **form** it has. So some of them could be true together.`, tool: {n: 'Who would say this?', d: 'Fifteen sentences. Find the theory behind each one.', h: 'lab.html#consc/theory/who'}}],
 k: ['Re-entry: local loops in sensory areas are enough for experience. Report comes later.', 'Prediction: experience is the best guess, corrected by the senses and rooted in the body.', 'Re-entry is hard to prove without report. Prediction bends too easily.', 'The theories partly answer different questions.'],
 x: [{q: 'A clear picture is seen, nothing has to be reported, and only the back of the brain is active. Which theory is happiest?', o: ['Re-entry', 'Higher-order', 'Workspace', 'None of them'], a: 'Re-entry', w: 'Integrated information would be content too. The two front theories would have to explain it.'},
  {q: 'For which theory is being alive most important?', o: ['Prediction, in the version of Seth', 'The global neuronal workspace', 'Recurrent processing theory', 'Higher-order thought theory'], a: 'Prediction, in the version of Seth', w: 'The guess about the own body keeps the organism alive and gives the base of the self.'},
  {q: 'What does "preconscious" mean in the workspace theory?', o: ['Strong enough, but not attended and not broadcast', 'Too weak to be processed by any brain area', 'Remembered from early childhood only', 'Present in deep anaesthesia only'], a: 'Strong enough, but not attended and not broadcast', w: 'Re-entry theory says that just this may already be experience.'}],
 r: [['Lamme. Towards a true neural stance on consciousness. Trends Cogn Sci 2006', 'https://doi.org/10.1016/j.tics.2006.09.001'], ['Dembski et al. Perceptual awareness negativity. Trends Cogn Sci 2021', 'https://doi.org/10.1016/j.tics.2021.05.009'], ['Corcoran et al. Integrated information and predictive processing: an adversarial review. Neurosci Biobehav Rev 2026', 'https://arxiv.org/abs/2509.00555'], ['Seth and Bayne. Theories of consciousness. Nat Rev Neurosci 2022', 'https://doi.org/10.1038/s41583-022-00587-4']]},

{t: 'What nobody knows yet: the hard problem, animals, machines', m: 11, g: ['State the hard problem and four answers to it', 'Judge claims about animals and machines', 'Plan how to go on reading'],
 s: [
  {h: 'The hard problem', v: {g: 'deep', cap: 'You can describe each part and each signal. Does this tell you what it is like to see red?'}, p: `In 1995 the philosopher David Chalmers divided the field:

- **Easy problems**, which may take a century: how the brain tells colours apart, pays attention, reports, sleeps.
- **The hard problem**: why is there **something it is like** to do this? Why is it not all dark inside?

Four kinds of answer:

| Answer | In one sentence |
| **Physicalism** | Experience is brain activity; the gap will close |
| **Illusionism** | The special inner glow is itself a wrong belief |
| **Dualism** | Experience is something more than matter |
| **Panpsychism** | A simple form of it is in all matter |

Science cannot decide between them today. Working researchers mostly study the easy problems and hope that the hard one shrinks.`, q: {q: 'Which is the hard problem?', o: ['Why brain activity is felt at all', 'How the brain tells red from green', 'Why we sleep for a third of life', 'How attention chooses its target'], a: 'Why brain activity is felt at all', w: 'The other three ask for a mechanism. We know how such answers look.'}},
  {h: 'A bet about wine', v: {lab: 'consc/maps/nets', s: 14, cap: 'After decades of search there are good candidates for the trace of consciousness, and no agreement.'}, p: `In 1998 the neuroscientist Christof Koch bet David Chalmers a **case of wine**: within 25 years the trace of consciousness in the brain would be found and clear. In 2023 Koch paid.

What **is** solid after all these years?
1. **Arousal** systems in the brainstem, hypothalamus and basal forebrain must be at work.
2. The **thalamus and cortex** together carry content. The cerebellum is hardly needed.
3. Loss of consciousness goes with **simple, local** activity. Rich, linked activity goes with experience.
4. Much processing is **unconscious**, but less deep than was once claimed.
5. Some silent patients are **aware**.

What is open: front or back, early or late, and above all **why**.`, q: {q: 'Which statement is best supported?', o: ['Rich, linked activity goes with experience', 'The frontal lobe is the seat of consciousness', 'Consciousness starts exactly at 300 ms', 'Every silent patient is without awareness'], a: 'Rich, linked activity goes with experience', w: 'It holds in sleep, anaesthesia and brain injury, whichever theory you prefer.'}},
  {h: 'Animals', v: {eeg: 'rem', t: 0, win: 10, cap: 'Human REM sleep. Mammals and birds have REM-like sleep too. Nobody can ask them about dreams.'}, p: `They cannot tell us, so we look for signs: a similar brain, pain that is **weighed** against a reward, play, self-recognition, learning that in people needs awareness.

In April 2024 a group of researchers signed the **New York Declaration**:
- **Strong** support for experience in other **mammals** and in **birds**.
- At least a **realistic possibility** in all vertebrates, and in many others: octopus, crabs, insects.

Birds have no layered cortex like ours, so a layered cortex is perhaps not necessary.

It is a **statement of opinion** by experts and not an experiment. Its practical part: if there is a realistic possibility, one should take it into account.`, q: {q: 'What does the declaration say about insects?', o: ['Experience is a realistic possibility', 'Experience has been proved in them', 'Experience has been ruled out', 'They were not mentioned at all'], a: 'Experience is a realistic possibility', w: 'Strong support was claimed only for mammals and birds.'}},
  {h: 'Machines', v: {f: 'cs-conn', cap: 'A brain network. The theories disagree about whether the same pattern in a computer would matter.'}, p: `| If you believe | A computer could be conscious |
| **Workspace, higher-order** | In principle, with the right program |
| **Integrated information** | Hardly on usual chips, whatever the program does |
| **Seth's prediction theory** | Unlikely without a living body |

In 2023 nineteen researchers made a list of **signs** from several theories. Their result: **no** system of that time was a strong candidate, and no clear technical barrier stands in the way of building one that shows many signs. A statistical model of January 2026 came to a similar view of chat programs from 2024: evidence against, but **not decisive**.

A chat program learned from human text. So its **words** about feelings prove nothing, in either direction. This is the problem of reports again, in its sharpest form. It holds for the program that helped to write this course as well.`, q: {q: 'A chat program writes "I am sad". What does it show?', o: ['Nothing certain: it learned from human text', 'It has feelings, since a report is enough', 'It has none, since machines never can', 'It has passed the test of 2023'], a: 'Nothing certain: it learned from human text', w: 'One has to look at how the system is built, and even then theories disagree.'}},
  {h: 'How to go on', v: {lab: 'consc/maps/vacht', s: 12, cap: 'You began with the arousal systems. Now you can read the papers about them.'}, p: `You now know enough to read original papers. A good order:

1. **Seth and Bayne 2022**, one review of all theories.
2. **Cogitate 2025**, the large test. First the predictions, then the results.
3. **Casarotto 2016** and **Bodien 2024**, patients.
4. One paper **against** your favourite theory. Each month.

For each paper write five lines: What was compared? Was the input the same? What did people have to do? How many? What would have proved the authors **wrong**?

! For your patients the order is the other way round. First treat pain, talk to him, explain what you do, and examine again tomorrow. All theories agree on that.`, tool: {n: 'Who would say this?', d: 'A last test over all five theories.', h: 'lab.html#consc/theory/who'}}],
 k: ['The hard problem: why is brain activity felt at all? No experiment answers it today.', 'Solid: arousal systems, thalamus with cortex, rich linked activity, hidden awareness.', 'Animals: strong support for mammals and birds, a realistic possibility for many more.', 'Machines: words are no proof. The answer depends on the theory.'],
 x: [{q: 'Which view says that the special inner glow is a wrong belief?', o: ['Illusionism', 'Dualism', 'Panpsychism', 'Integrated information'], a: 'Illusionism', w: 'It does not say that you are asleep or a robot. It says that experience is not what it seems.'},
  {q: 'An unresponsive patient needs a painful dressing. Which action fits our knowledge?', o: ['Give pain relief and explain what you do', 'Skip it, since he shows no awareness', 'Wait until a PCI has been measured', 'Ask the family to hold his hands tight'], a: 'Give pain relief and explain what you do', w: 'Some silent patients are aware, and no test can rule it out.'},
  {q: 'Which question to a paper protects you best from a too beautiful story?', o: ['What result would have proved them wrong?', 'How famous is the journal it is in?', 'How colourful are the brain pictures?', 'How long is the list of its authors?'], a: 'What result would have proved them wrong?', w: 'If nothing could have, the study was no test.'}],
 r: [['Chalmers. Facing up to the problem of consciousness. J Conscious Stud 1995', 'https://consc.net/papers/facing.html'], ['New York Declaration on Animal Consciousness, 2024', 'https://sites.google.com/nyu.edu/nydeclaration/declaration'], ['Butlin et al. Consciousness in artificial intelligence. 2023', 'https://arxiv.org/abs/2308.08708'], ['Initial results of the Digital Consciousness Model. 2026', 'https://arxiv.org/abs/2601.17060'], ['Seth and Bayne. Theories of consciousness. Nat Rev Neurosci 2022', 'https://doi.org/10.1038/s41583-022-00587-4']]}
]});
