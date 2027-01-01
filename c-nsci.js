/* Course: Neuroscience. General neuroscience before Consciousness. Seven units, added one at a time. Diagrams mostly from OpenStax, see docs/nsci-SOURCES.md */
(window.COURSES = window.COURSES || {}).nsci = {n: 'Neuroscience', short: 'Neuroscience', lead: 'How cells, chemistry and circuits make a brain that senses, moves, learns and decides. With real recordings and live models.',
note: 'Do Anatomy first: cells, the spike, the synapse and the tracts are taken as known. An AI wrote this course from open textbooks and papers; no neurologist has reviewed it. Diagrams: OpenStax, CC BY-NC-SA 4.0.', units: []};
window.COURSES.nsci.units.push({n: 'The neuron in depth', d: 'Voltage, channels, dendrites, synapses: the machine that everything else is built from.', l: [
{t: 'Where the voltage comes from', m: 10, g: ['Explain the two forces on an ion', 'Say why a resting cell is negative', 'Predict what a change of potassium does'],
 s: [
  {h: 'Two forces on every ion', v: {f: 'nb-force', cap: 'Charges: equal ones push each other away, opposite ones attract.'}, p: `A neuron is a bag of salt water in salt water. Between the two lies a thin fatty wall that ions cannot cross. They need a **channel**.

When a channel opens, two forces act on an ion:

1. **Concentration**: ions move from where there are many to where there are few.
2. **Charge**: a positive ion is drawn to the negative side.

The two can point in the same direction or against each other. Almost everything a neuron does follows from this.

| Ion | Mostly found | At rest it is pulled |
| Sodium Na⁺ | Outside | In, by both forces |
| Potassium K⁺ | Inside | Out by concentration, in by charge |
| Calcium Ca²⁺ | Outside | In, very strongly |
| Chloride Cl⁻ | Outside | Nearly balanced |`, q: {q: 'A sodium channel opens in a resting cell. Sodium goes in because', o: ['both forces push it in', 'only its charge pulls it in', 'a pump carries it in', 'the cell needs its energy'], a: 'both forces push it in', w: 'Many outside, few inside, and the inside is negative. Nothing holds it back.'}},
  {h: 'The pump charges the battery', v: {f: 'nb-pump', cap: 'Pumps use energy to move ions against their gradient. Right: the sodium and potassium pump.'}, p: `Channels let ions run **downhill**. Something must first carry them **uphill**. This is the work of the **sodium and potassium pump**:

- **3 sodium out, 2 potassium in**, for each ATP.
- It never makes a spike. It only keeps the difference that spikes use up.

Each spike moves very few ions. A large axon without a working pump can still fire thousands of times. But in the end the battery is empty.

The price is high. The brain has about 2% of the weight of the body and takes about **20%** of its energy at rest. Keeping ions in place is the biggest part of it.`, q: {q: 'The pump is blocked for one second. What happens to the next spike?', o: ['Almost nothing changes', 'It cannot start at all', 'It becomes twice as high', 'It runs backwards'], a: 'Almost nothing changes', w: 'The stored difference is large. Trouble comes only after many spikes or a longer stop.'}},
  {h: 'Each ion has a balance point', v: {f: 'nb-ions', cap: 'Much potassium inside. Much sodium, chloride and calcium outside.'}, p: `Open **only** potassium channels. Potassium runs out and leaves the inside negative. The negative inside pulls it back. At some voltage the two forces are equal and nothing more moves, although the channels are open. This is the **equilibrium potential**.

| Ion | Balance point, about |
| Potassium | **-95 mV** |
| Chloride | **-65 mV** |
| Sodium | **+65 mV** |
| Calcium | above **+120 mV** |

One rule to keep: **an ion pulls the voltage towards its own balance point, when its channels are open.** So opening sodium or calcium channels excites. Opening potassium channels calms.`, d: `The value comes from the Nernst equation: E = (61.5 / z) x log10(outside / inside), in mV at 37 °C, with z the charge of the ion. For potassium 4 mM outside and 140 mM inside: 61.5 x log10(0.0286) = -95 mV.`, tool: {n: 'Try it: the voltage lab', d: 'Move the salts and watch the three balance points.', h: 'lab.html#nsci/volt/rest'}, q: {q: 'A drug opens extra potassium channels. The cell becomes', o: ['more negative and calmer', 'more positive and excited', 'completely neutral at zero', 'filled with sodium'], a: 'more negative and calmer', w: 'It is pulled towards -95 mV, away from the border for a spike.'}},
  {h: 'Why rest is near -70', v: {f: 'nb-leak', cap: 'Leak channels for potassium are always open. They bring the voltage back after every disturbance.'}, p: `At rest many **leak channels** for potassium are open, and only a few ways for sodium. So the voltage lies near potassium, but not quite: a little sodium leaks in and lifts it to about **-70 mV**.

Think of a tug of war. Each ion pulls to its own point. The one that **passes most easily** pulls hardest.

- At rest: potassium wins.
- At the top of a spike: sodium wins for a millisecond.
- After it: potassium wins more than before, so there is an **undershoot**.

The numbers of ions hardly change in all this. Only the **doors** change.`, q: {q: 'What changes during a spike?', o: ['Which channels are open', 'The amount of salt in the blood', 'The direction of the pump', 'The thickness of the membrane'], a: 'Which channels are open', w: 'Permeability changes within a fraction of a millisecond, concentration hardly at all.'}},
  {h: 'In the clinic', v: {f: 'nb-volt', cap: 'The voltage is measured with one electrode inside the cell and one outside.'}, p: `- **High potassium** in the blood: cells become less negative. First twitchy, then silent, because sodium channels stay inactivated. Weakness and a stopped heart.
- **Low potassium**: cells more negative, harder to excite. Weakness again.
- **Stroke**: no oxygen, no ATP, the pump stops. Ions run back, the cell swells. This is the early swelling that you see on **diffusion MRI** within minutes.
- **Digoxin** blocks the same pump in the heart.

! Weak legs all over, with no sensory level? Send the **potassium** before you think of rare diseases.`}],
 k: ['Two forces: concentration and charge.', 'The pump builds the difference, channels use it.', 'An open channel pulls the voltage to the balance point of its ion: K about -95, Na about +65.', 'Rest is near -70 mV because potassium leaks most.'],
 x: [{q: 'A cell has only chloride channels open. Where does its voltage go?', o: ['To about -65 mV', 'To about +65 mV', 'To exactly 0 mV', 'To about -95 mV'], a: 'To about -65 mV', w: 'The balance point of chloride in a mature neuron lies close to rest.'},
  {q: 'Potassium outside rises from 4 to 8 mM. The resting voltage becomes', o: ['less negative', 'more negative', 'unchanged', 'positive'], a: 'less negative', w: 'The difference between inside and outside is smaller, so the balance point of potassium moves up.'},
  {q: 'Why is an area without blood bright on diffusion MRI within minutes?', o: ['The pump stops and cells swell', 'Blood collects outside the vessels', 'Myelin breaks down at once', 'The cells begin to divide'], a: 'The pump stops and cells swell', w: 'Water moves into the cells, where it is less free to move.'}],
 r: [['OpenStax, Behavioral Neuroscience 2.3: Principles of bioelectricity', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-3-principles-of-bioelectricity'], ['OpenStax 2.4: Mechanisms of neural signaling', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-4-mechanisms-of-neural-signaling']]},

{t: 'Ion channels and firing patterns', m: 10, g: ['Name the families of channels', 'Read a real spike', 'Explain why two neurons answer the same current differently'],
 s: [
  {h: 'Doors with different keys', v: {f: 'nb-chan', cap: 'Three common families: always open, opened by a molecule, opened by voltage.'}, p: `A channel is a protein with a hole that fits **one** kind of ion.

| Family | Opened by | Example |
| **Leak** | Nothing, mostly open | Resting voltage |
| **Ligand-gated** | A molecule | GABA-A, NMDA |
| **Voltage-gated** | A change of voltage | Spike |
| **Mechanical, heat** | Stretch, temperature | Touch, pain |

People have genes for hundreds of channel proteins. Each neuron builds its own mixture. So two neurons of the same shape can behave like two different machines.

Anatomy told you how the spike runs: [[see it again::course.html#anat/2]]. Here we look at a real one.`, q: {q: 'Which family gives a neuron its resting voltage?', o: ['Leak channels', 'Ligand-gated channels', 'Mechanical channels', 'Heat channels'], a: 'Leak channels', w: 'They are open when nothing happens, mostly for potassium.'}},
  {h: 'One real spike', v: {f: 'nb-one', cap: 'A real spike of one neuron, recorded with a glass pipette inside the cell. Its height is about 100 mV.'}, p: `Read the curve from left to right:

1. **Slow climb** by the injected current.
2. **Border** near -40 mV in this cell. Sodium channels open and bring in more sodium, which opens more of them.
3. **Top** near +58 mV: close to the balance point of sodium.
4. **Down**: sodium channels close **themselves** (inactivation), and potassium channels open.

From the border to the top: less than half a millisecond. Down again: about 2 ms.

After a spike the sodium channels need a moment before they can open again. This **refractory time** sets a limit to the speed, and it stops the spike from running backwards.`, tool: {n: 'Try it: the spike lab', d: 'Block the sodium channels. Then weaken potassium.', h: 'lab.html#nsci/spike/normal'}, q: {q: 'What ends the rising part of a spike?', o: ['Sodium channels inactivate', 'The pump becomes faster', 'Sodium outside is used up', 'Chloride channels close'], a: 'Sodium channels inactivate', w: 'They close although the voltage is still high. Potassium channels then bring the voltage down.'}},
  {h: 'The same current, two answers', v: {f: 'nb-cells', cap: 'Two real neurons with the same current of 200 pA for half a second. Above 6 spikes, below 54.'}, p: `Look at the two recordings. Same current, same time.

- **Above**: a few spikes, first quick, then slower. This slowing is **adaptation**. Extra potassium channels open with each spike and act as a brake.
- **Below**: a **fast-spiking** cell. Thin spikes, little slowing, nine times as many. Its special potassium channels (Kv3) close the spike at once, so the next can follow.

In the cortex cells of the first kind are often **pyramidal** cells that excite. Fast-spiking cells are **inhibitory** interneurons. They keep time and hold the excitation in check.

If the fast ones fail, the balance tips. In **Dravet syndrome** a sodium channel (SCN1A) is faulty, and it is used most by these inhibitory cells. The result is severe epilepsy.`, tool: {n: 'Try it: real neurons', d: 'Three living cells. Change the current and count.', h: 'lab.html#nsci/cells/reg'}, q: {q: 'Why can a sodium channel blocker make Dravet syndrome worse?', o: ['It weakens the inhibitory cells further', 'It opens more calcium channels', 'It destroys the blood-brain barrier', 'It blocks the sodium pump as well'], a: 'It weakens the inhibitory cells further', w: 'This is why carbamazepine, lamotrigine and phenytoin are avoided.'}},
  {h: 'Cells that need no input', v: {eeg: 'g3', t: 0, win: 6, cap: 'Real spike and wave over the whole head. Bursts in the thalamus with T-type calcium channels take part in this rhythm.'}, p: `Some neurons fire **by themselves**. Two channels are typical:

- **HCN** channels open when the cell becomes **more** negative, and lift it up again. So each spike prepares the next. The heart does the same.
- **T-type calcium** channels give a short **burst** after the cell was held down.

You find such pacemakers in the brainstem for breathing, in the body clock, in dopamine cells and in the thalamus.

The thalamus has **two modes**. In waking it sends single spikes, a fair copy of the input. In deep sleep and in absences it fires in bursts and sends a rhythm instead of news. **Ethosuximide** blocks T-type channels and stops absences.`, q: {q: 'Which medicine acts on the channel behind thalamic bursts?', o: ['Ethosuximide', 'Levodopa', 'Baclofen', 'Pyridostigmine'], a: 'Ethosuximide', w: 'It is a first choice for childhood absence epilepsy.'}},
  {h: 'In the clinic', v: {f: 'nb-phases', cap: 'The phases of a spike, drawn. Compare it with the real one before.'}, p: `| Acts on | Examples | Effect |
| Sodium channels | Lidocaine, carbamazepine, phenytoin | Fewer repeated spikes |
| Potassium channels | 4-aminopyridine | Broader spike, better release |
| Calcium channels | Gabapentin, ethosuximide | Less release, fewer bursts |

Most of these drugs are **use-dependent**. They bind best to channels that open often. So the busy cells of a seizure are hit, and a quiet cell works on.

! Many epilepsy medicines and all local anaesthetics act on channels that the **heart** has too. Before a loading dose of phenytoin: monitor, slow drip, good vein.`}],
 k: ['Leak, ligand-gated, voltage-gated, and mechanical or heat channels.', 'A real spike: about 100 mV high, about 2 ms long. Sodium channels close themselves.', 'The mix of channels decides the pattern: adapting, fast-spiking, pacemaker, burst.', 'Use-dependent drugs hit the busiest cells most.'],
 x: [{q: 'A cell slows down although the current stays the same. This is', o: ['adaptation', 'summation', 'inactivation block', 'refractory death'], a: 'adaptation', w: 'Potassium channels that open with each spike act as a growing brake.'},
  {q: 'What limits how fast a neuron can fire?', o: ['The refractory time', 'The size of its nucleus', 'The length of the dendrites', 'The sugar in the blood'], a: 'The refractory time', w: 'Sodium channels must recover first.'},
  {q: 'Pufferfish poison blocks sodium channels. What is lost first?', o: ['Spikes in nerves', 'The resting voltage', 'The work of the pump', 'The leak of potassium'], a: 'Spikes in nerves', w: 'Rest does not depend on these channels. Without spikes, feeling and breathing fail while the heart beats on for a time.'}],
 r: [['OpenStax 2.4: Mechanisms of neural signaling', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-4-mechanisms-of-neural-signaling'], ['Hodgkin and Huxley. A quantitative description of membrane current. J Physiol 1952', 'https://doi.org/10.1113/jphysiol.1952.sp004764'], ['Recordings: S. W. Harden, pyABF sample data', 'https://github.com/swharden/pyABF']]},

{t: 'Dendrites: how one cell decides', m: 9, g: ['Explain summation in time and space', 'Say why the place of a synapse matters', 'Describe spines and when they are lost'],
 s: [
  {h: 'Thousands of voices', v: {f: 'nb-neuron', cap: 'Dendrites receive, the cell body adds up, the axon sends.'}, p: `A typical neuron of your brain is in contact with about **7,000** others. Most of these contacts sit on its **dendrites**.

Each one whispers:
- **EPSP**, excitatory: a small lift, often less than 1 mV.
- **IPSP**, inhibitory: a small push down, or only a hole in the membrane.

The border for a spike lies some 15 mV above rest. So one voice is not enough. The neuron has to **add**. The decision is made where the axon begins, at the **initial segment**: it has the most sodium channels and the lowest border.

Below the border: nothing leaves the cell. Above it: one full spike.`, q: {q: 'Where does the spike usually start?', o: ['At the beginning of the axon', 'At the tips of the dendrites', 'In the nucleus of the cell', 'At the end of the axon'], a: 'At the beginning of the axon', w: 'The initial segment has the highest density of sodium channels.'}},
  {h: 'Adding up in time and space', v: {f: 'nb-summ', cap: 'Temporal summation, spatial summation, and the effect of inhibition.'}, p: `- **Space**: several synapses at the **same moment**. Their lifts add.
- **Time**: one synapse **again and again**, before the last lift has faded.

How long does a lift last? That depends on the cell. Its **time constant** is some 10 to 20 ms. A cell with a short one hears only what comes together: a **coincidence detector**. A cell with a long one collects.

And the **place**: a lift at the far tip of a dendrite leaks away on its journey. At the cell body little of it is left. Cells balance this in part, with stronger synapses far out.`, tool: {n: 'Try it: the synapse lab', d: 'Send twenty inputs together. Then spread them out.', h: 'lab.html#nsci/syn/space'}, q: {q: 'Twenty weak inputs arrive over 80 ms instead of at once. The cell stays silent because', o: ['each lift fades before the next ones come', 'the synapses have become inhibitory', 'the axon is too long for so many inputs', 'the inputs block each other at the synapse'], a: 'each lift fades before the next ones come', w: 'Timing is part of the message.'}},
  {h: 'The brake at the right place', v: {f: 'nb-psp', cap: 'Inhibitory and excitatory potentials and the ions behind them.'}, p: `Inhibition does not need to push the voltage down. GABA-A channels let chloride pass, and chloride sits near rest. So at rest you see almost **nothing**. But when excitation comes, it drains through the open channels. This is **shunting**: like a hole in a garden hose.

Place decides everything:
- On the **dendrite**: silences one branch.
- On the **cell body**: silences the whole cell.
- On the **initial segment**: a veto over every spike.

Different interneurons choose different places. So "GABA" is not one brake, it is many.`, q: {q: 'Why is a synapse at the initial segment so powerful?', o: ['It acts where the spike is made', 'It uses much more transmitter', 'It is the oldest one of the cell', 'It excites and inhibits at once'], a: 'It acts where the spike is made', w: 'All the sums of the dendrites pass here.'}},
  {h: 'Dendrites calculate', v: {f: 'nb-ampa', cap: 'The NMDA receptor opens only with glutamate and a lifted voltage. Neighbouring synapses help each other in this way.'}, p: `For a long time dendrites were seen as passive wires. They are not. They have their own channels.

- Ten synapses **close together** on one branch can lift it so far that **NMDA** receptors open. The branch gives a strong local answer of its own. The same ten, spread over the tree, do not.
- So each branch is a small judge, and the cell body collects the verdicts.
- In human cortex a special **calcium spike** was found in dendrites in 2020. It answers to one input **or** the other, and less to both together. One cell can solve a problem that was thought to need a network.

In 2021 researchers copied one cortical neuron with an artificial network. They needed **five to eight layers**. Without the NMDA receptors **one** layer was enough.`, q: {q: 'Ten active synapses work best when they lie', o: ['close together on one branch', 'spread over the whole tree', 'on the axon far from the cell', 'on ten different neurons'], a: 'close together on one branch', w: 'Together they open NMDA receptors, and the branch answers more strongly than the sum.'}},
  {h: 'Spines, and when they go', v: {f: 'dm-tau', cap: 'Tau tangles in Alzheimer disease. The loss of synapses fits the loss of memory better than the plaques do.'}, p: `Most excitatory synapses sit on **spines**, little knobs on the dendrite. A spine is a room of its own for calcium. It can grow in minutes when a synapse becomes stronger, and shrink again.

Spines change in disease:
- **Alzheimer disease**: synapses are lost early, and this loss fits the symptoms well.
- **Chronic stress**: dendrites in the hippocampus become shorter, in animals partly reversible.
- **Fragile X syndrome**: many thin, immature spines.

! When a patient with dementia changes over days, do not blame the spines. They change over months and years. Look for infection, medicines, a full bladder, a fall.`}],
 k: ['About 7,000 contacts, each worth less than 1 mV. The cell adds and decides at the initial segment.', 'Summation in space and time; the time constant is 10 to 20 ms.', 'Inhibition is often a hole and not a push. Its place decides its power.', 'Dendrites have active channels: one branch is already a small calculator.'],
 x: [{q: 'What is shunting inhibition?', o: ['Open channels drain the excitation', 'The cell is pushed to -95 mV', 'The axon is cut for a moment', 'The excitatory synapse is removed'], a: 'Open channels drain the excitation', w: 'The voltage at rest hardly changes, but later lifts become small.'},
  {q: 'Which cell is the best coincidence detector?', o: ['One with a short time constant', 'One with a long time constant', 'One without any dendrites', 'One with a broken pump'], a: 'One with a short time constant', w: 'Inputs add only when they come nearly together.'},
  {q: 'What sits on most spines?', o: ['An excitatory synapse', 'An inhibitory synapse', 'A piece of myelin', 'A blood vessel'], a: 'An excitatory synapse', w: 'Inhibitory synapses prefer the shaft, the cell body and the initial segment.'}],
 r: [['OpenStax 2.4: Mechanisms of neural signaling', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-4-mechanisms-of-neural-signaling'], ['Gidon et al. Dendritic action potentials and computation in human cortical neurons. Science 2020', 'https://doi.org/10.1126/science.aax6239'], ['Beniaguev et al. Single cortical neurons as deep artificial neural networks. Neuron 2021', 'https://doi.org/10.1016/j.neuron.2021.07.002']]},

{t: 'Release and receptors', m: 10, g: ['Follow one release step by step', 'Compare fast and slow receptors', 'Say how the message is switched off'],
 s: [
  {h: 'Calcium is the trigger', v: {f: 'nb-fuse', cap: 'The vesicle is docked. Calcium comes in, the vesicle fuses, the transmitter is out.'}, p: `1. The spike reaches the ending and opens **calcium channels**.
2. Calcium is 10,000 times rarer inside than outside. It rushes in.
3. It binds to **synaptotagmin**, the sensor on the vesicle.
4. **SNARE** proteins of vesicle and membrane are wound together like a zip. The two membranes become one.
5. The content is in the gap. All this takes less than a millisecond.

No calcium, no release, even with a perfect spike.

Poisons show the machine: **botulinum** and **tetanus** toxins cut SNARE proteins. Botulinum acts at the muscle, which becomes limp. Tetanus travels to the cord and stops the **brakes**, so the muscle becomes stiff.`, q: {q: 'Botulinum and tetanus cut the same kind of protein. Why is one limp and one stiff?', o: ['They act on different cells', 'They cut at a different speed', 'One acts on calcium outside', 'One blocks the sodium pump'], a: 'They act on different cells', w: 'Botulinum stops release at the muscle. Tetanus stops release of glycine and GABA in the cord.'}},
  {h: 'Packets and chance', v: {f: 'nb-life', cap: 'The life of a transmitter: made, packed, released, received, removed.'}, p: `In 1954 Katz saw that answers come in **steps of equal size**. One step is one vesicle, a **quantum**, with some thousand molecules.

And release is a **gamble**. At many synapses of the cortex a spike releases a packet only in a part of the cases, often in less than half. This seems wasteful. But it gives the synapse a dial: change the **chance**, and the synapse is stronger or weaker.

With quick repeats:
- **Facilitation**: leftover calcium raises the chance. The answer grows.
- **Depression**: the ready vesicles run out. The answer shrinks.

! This is the trick of the repetitive nerve test. In **Lambert-Eaton** syndrome calcium channels are missing, and quick repeats make the answer **grow**. In **myasthenia** slow repeats make it **shrink**.`, q: {q: 'Which change of release fits Lambert-Eaton syndrome?', o: ['The chance of release is low and rises with use', 'The packets have become much too large', 'The packets are released without any spike', 'The transmitter cannot be removed again'], a: 'The chance of release is low and rises with use', w: 'Calcium from several spikes adds up and partly replaces the lost channels.'}},
  {h: 'Two kinds of ear', v: {f: 'nb-meta', cap: 'Left: the receptor is the channel. Right: the receptor starts a chain inside the cell.'}, p: `| | Ionotropic | Metabotropic |
| **Is** | A channel itself | A receptor with a G protein |
| **Starts** | Under 1 ms | Tens of ms to seconds |
| **Lasts** | Milliseconds | Seconds to minutes, or longer |
| **Does** | Lets ions through | Opens channels, changes enzymes and genes |

The first kind carries **news**. The second sets the **mood** of the cell: how easily it answers to the news.

So a transmitter is not good or bad, fast or slow. **The receptor decides.** Acetylcholine excites muscle through a fast channel and slows the heart through a slow receptor.`, q: {q: 'The same transmitter excites one cell and calms another. Why?', o: ['The two cells have different receptors', 'The transmitter changes its form on the way', 'The vesicles are larger in one of the cells', 'The spike runs backwards in one of them'], a: 'The two cells have different receptors', w: 'The message is in the receiver.'}},
  {h: 'Switching it off', v: {f: 'nb-ssri', cap: 'Left: serotonin is taken back. Right: an SSRI blocks the way back, and more stays in the gap.'}, p: `A message that does not stop is no message. Three ways to end it:

1. **Taken back** by a transporter: dopamine, serotonin, noradrenaline, GABA, glutamate.
2. **Cut** by an enzyme: acetylcholine, by acetylcholinesterase.
3. **Drifting away.**

Half of psychiatry and neurology works here:
- **SSRIs** block the transporter for serotonin.
- **Cocaine** blocks the one for dopamine.
- **Donepezil, pyridostigmine** and nerve gas block acetylcholinesterase. The dose makes the difference.

! Small pupils, sweat, saliva, slow heart, weak muscles: **too much acetylcholine**. Think of organophosphates. Protect yourself, then oxygen and atropine.`, q: {q: 'How is acetylcholine removed from the gap?', o: ['An enzyme cuts it', 'A transporter takes it back whole', 'It is pumped into the blood', 'It is never removed'], a: 'An enzyme cuts it', w: 'The choline is then taken back and used again.'}},
  {h: 'Talking back, and no gap at all', v: {f: 'nb-retro', cap: 'Retrograde signal: the receiving cell makes a messenger that acts on the sender.'}, p: `**Backwards.** The receiving cell can answer. It makes **endocannabinoids** or **nitric oxide**, which move to the sender and turn release down or up. The plant cannabis acts on the same receptor, **CB1**, all at once and everywhere, and not only where it is needed.

**On itself.** Many endings carry **autoreceptors** for their own transmitter: "enough, stop". This is one idea of why antidepressants need weeks: first these brakes must wear off. It is likely but not the whole story.

**Without a gap.** **Electrical synapses** join two cells by small tunnels, gap junctions. No delay, both directions. They keep groups of cells in step, for example inhibitory cells of the cortex.`}],
 k: ['Calcium triggers release through synaptotagmin and SNARE proteins.', 'Transmitter comes in packets, and release is a matter of chance that can be changed.', 'Ionotropic receptors carry the news, metabotropic ones set the mood.', 'Off switches: transporter, enzyme, drift. Many medicines act there.'],
 x: [{q: 'No calcium is in the bath around a synapse. A spike arrives. What is released?', o: ['Nothing', 'Half of the normal amount', 'The double amount', 'Only slow transmitters'], a: 'Nothing', w: 'Calcium from outside is the trigger.'},
  {q: 'A receptor works through a G protein. Which effect do you expect?', o: ['Slow and long-lasting', 'Within a tenth of a millisecond', 'None at all in neurons', 'Only an opening of its own pore'], a: 'Slow and long-lasting', w: 'It has to start a chain of steps inside the cell.'},
  {q: 'A farmer has small pupils, wet lungs and twitching muscles. What is too active?', o: ['Acetylcholine', 'Dopamine', 'GABA', 'Serotonin'], a: 'Acetylcholine', w: 'Organophosphates block its enzyme.'}],
 r: [['OpenStax 2.1: Neural communication', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-1-neural-communication'], ['OpenStax 3.1: General neurochemistry principles', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/3-1-general-neurochemistry-principles'], ['Del Castillo and Katz. Quantal components of the end-plate potential. J Physiol 1954', 'https://doi.org/10.1113/jphysiol.1954.sp005129']]}
]});
window.COURSES.nsci.units.push({n: 'Brain chemistry', d: 'Two fast transmitters carry the news. A handful of slow ones set the mood of the whole brain.', l: [
{t: 'Glutamate and GABA: go and stop', m: 10, g: ['Compare AMPA, NMDA and metabotropic receptors', 'Explain why GABA calms', 'Use the balance to explain seizures and drugs'],
 s: [
  {h: 'Two amino acids do most of the work', v: {f: 'nb-glucycle', cap: 'Glutamate goes from neuron to astrocyte and back as glutamine.'}, p: `About four of five neurons of the cortex use **glutamate**, and nearly all others **GABA**. The famous ones, dopamine and serotonin, are made by less than one cell in ten thousand.

Glutamate is cheap. Food and sugar give it. But outside the cells it is **poison**, so it must go fast. **Astrocytes** take it up, turn it into harmless **glutamine**, and hand it back.

GABA is made from glutamate in **one** step, by the enzyme **GAD**. The accelerator is the raw material of the brake. The enzyme needs **vitamin B6**. So isoniazid, which uses up B6, can cause seizures. The treatment is pyridoxine.`, q: {q: 'A man took many isoniazid tablets and seizes on and on. Which treatment goes to the cause?', o: ['Pyridoxine (vitamin B6)', 'Thiamine (vitamin B1)', 'Folic acid (vitamin B9)', 'Phenytoin only'], a: 'Pyridoxine (vitamin B6)', w: 'Without B6 the brain cannot make GABA. Benzodiazepines then have little to work with.'}},
  {h: 'Three ears for glutamate', v: {f: 'nb-glurec', cap: 'AMPA, NMDA and the metabotropic glutamate receptors.'}, p: `| Receptor | Lets in | Role |
| **AMPA** | Sodium | The fast answer, a few ms |
| **NMDA** | Sodium and **calcium** | Learning, slow answer |
| **mGluR** | Nothing, G protein | Fine tuning |

The NMDA receptor is special. A **magnesium** ion sits in its pore like a cork. It leaves only when the cell is already lifted. So the channel needs **two** things at once: glutamate **and** a lifted voltage. It is the detector for "both together", and its calcium starts learning.

It also needs a helper, glycine or D-serine.`, q: {q: 'Why does an NMDA receptor stay closed in a resting cell, even with glutamate?', o: ['Magnesium blocks the pore', 'Calcium is missing outside', 'Glutamate cannot bind to it', 'The receptor is inside the cell'], a: 'Magnesium blocks the pore', w: 'AMPA receptors must first lift the voltage. Then the cork comes out.'}},
  {h: 'GABA: why it calms', v: {f: 'nb-gabarec', cap: 'GABA-A is a chloride channel. GABA-B works through a G protein and potassium.'}, p: `- **GABA-A**: a chloride channel. Fast.
- **GABA-B**: a G protein. Opens potassium channels and closes calcium channels. Slow. **Baclofen** acts here and relaxes stiff muscles.
- In the cord and the brainstem **glycine** does the same job as GABA. **Strychnine** blocks it: every touch causes a cramp.

GABA-A has many landing places for drugs: benzodiazepines, barbiturates, alcohol, propofol, steroids. They do not do the same:
- **Benzodiazepines** need GABA. They make the channel open **more often**.
- **Barbiturates** in a high dose open it **without** GABA. This is why they kill more easily.

In the unborn and the newborn chloride is high inside the cell, and GABA can **excite**. This is one reason why newborn seizures answer poorly to phenobarbital.`, tool: {n: 'Try it: the young neuron', d: 'See where chloride lies before birth.', h: 'lab.html#nsci/volt/baby'}, q: {q: 'Why are barbiturates more dangerous than benzodiazepines?', o: ['They open the channel without GABA', 'They block the sodium channel fully', 'They cannot enter the brain at all', 'They destroy the GABA-A receptor'], a: 'They open the channel without GABA', w: 'Benzodiazepines only help the GABA that is there, so their effect has a ceiling. With alcohol or opioids also they can kill.'}},
  {h: 'The balance', v: {eeg: 'szl', t: 20, win: 12, cap: 'A real seizure. Excitation has escaped its brake.'}, p: `Each pull on the accelerator calls for the brake. Cells of both kinds rise and fall together within milliseconds. This **balance** keeps the cortex awake and not in flames.

- **Too much go**: seizure, and dying cells. In stroke the pump stops, glutamate pours out, NMDA channels let calcium in, and calcium kills. This is **excitotoxicity**.
- **Too much stop**: sleepiness, slow breathing, coma.

Blocking glutamate after stroke saved animals. In people **all** large trials failed: too late, or the side effects were too strong. A good lesson about going from mouse to man.

Two drugs that act here: **memantine**, a weak NMDA blocker in Alzheimer disease, and **perampanel**, an AMPA blocker in epilepsy.`, q: {q: 'What kills neurons in excitotoxicity?', o: ['Too much calcium inside', 'Too little sodium outside', 'Too much GABA outside', 'Too little magnesium inside'], a: 'Too much calcium inside', w: 'It starts enzymes that cut the cell from within.'}},
  {h: 'In the clinic', v: {f: 'nb-gaba', cap: 'The life of GABA. Vigabatrin blocks the enzyme that breaks it down, GABA-T.'}, p: `| Drug or disease | Acts on |
| Diazepam, midazolam | GABA-A, more often open |
| Vigabatrin | Enzyme that breaks down GABA |
| Tiagabine | GABA transporter |
| Baclofen | GABA-B |
| Ketamine | NMDA, blocks the pore |
| Anti-NMDA encephalitis | NMDA receptors are taken away |
| Stiff person syndrome | Antibodies against GAD |

! In status epilepticus give the benzodiazepine **early and in full dose**. During a long seizure GABA-A receptors are pulled inside the cell, and after some 10 to 30 minutes the drug finds fewer of them.`}],
 k: ['Glutamate is the accelerator, GABA the brake, and GABA is made from glutamate with vitamin B6.', 'NMDA needs glutamate and a lifted voltage. It lets calcium in.', 'Benzodiazepines need GABA; barbiturates do not.', 'Too much glutamate kills by calcium. Trials against it in stroke failed.'],
 x: [{q: 'Why does a benzodiazepine work worse after 30 minutes of seizure?', o: ['GABA-A receptors move inside the cell', 'The liver breaks it down much faster', 'All the glutamate has been used up', 'The blood-brain barrier has closed'], a: 'GABA-A receptors move inside the cell', w: 'So time is the most important factor in status epilepticus.'},
  {q: 'Which receptor does baclofen use?', o: ['GABA-B', 'GABA-A', 'NMDA', 'Glycine'], a: 'GABA-B', w: 'Never stop it suddenly, above all not from a pump: fever, stiffness and seizures can follow.'},
  {q: 'Who cleans up glutamate after release?', o: ['Astrocytes', 'Red blood cells', 'Microglia only', 'The pituitary gland'], a: 'Astrocytes', w: 'They have the strongest transporters and send it back as glutamine.'}],
 r: [['OpenStax 3.2: Neurotransmitters made from amino acids', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/3-2-neurotransmitters-made-from-amino-acids'], ['Ikonomidou and Turski. Why did NMDA receptor antagonists fail clinical trials for stroke? Lancet Neurol 2002', 'https://doi.org/10.1016/S1474-4422(02)00164-3'], ['Naylor et al. Trafficking of GABA-A receptors during status epilepticus. J Neurosci 2005', 'https://doi.org/10.1523/JNEUROSCI.4944-04.2005']]},

{t: 'The modulators: small nuclei, whole brain', m: 11, g: ['Place the five systems', 'Say what each one tells the brain', 'Link each system to a disease and a drug'],
 s: [
  {h: 'A few cells speak to all', v: {f: 'nb-na', cap: 'The locus coeruleus, a tiny blue spot in the pons, reaches nearly the whole brain.'}, p: `Glutamate and GABA carry **what**. The modulators carry **how**: how awake, how eager, how careful.

Their plan is always the same: a **small nucleus**, axons with countless branches, release into the space around, slow receptors. The locus coeruleus has only some tens of thousands of cells on each side, and it speaks to the whole cortex.

| Transmitter | Comes from |
| **Dopamine** | Substantia nigra, ventral tegmental area |
| **Noradrenaline** | Locus coeruleus |
| **Serotonin** | Raphe nuclei |
| **Acetylcholine** | Basal forebrain, pons |
| **Histamine** | Tuberomammillary nucleus |

Real maps of them are in the Consciousness course: [[open the maps::lab.html#consc/maps/nat]].`, q: {q: 'What is typical of a modulator system?', o: ['Few cells with very wide branches', 'Many cells with very short axons', 'One fast channel in one small area', 'Cells that lie only in the cortex'], a: 'Few cells with very wide branches', w: 'So one small lesion can change the tone of the whole brain.'}},
  {h: 'Dopamine: is it worth it?', v: {f: 'nb-da', cap: 'Dopamine pathways from the midbrain to the striatum and the cortex.'}, p: `Dopamine is not "the pleasure molecule". It says: **this is worth an effort**, and **this was better than I thought**. More in the lecture on reward.

Three paths:
1. **Nigra to striatum**: starts movement. Lost in **Parkinson disease**.
2. **Tegmentum to accumbens**: wanting, learning from reward.
3. **Tegmentum to frontal cortex**: working memory. Too little and too much are both bad.

Two families of receptors: **D1** excites its cell, **D2** calms it. All medicines against psychosis block D2, and this explains their price: stiffness, restlessness, high prolactin.

! Vomiting in Parkinson disease: **no metoclopramide**. It blocks D2 in the brain. Domperidone hardly enters the brain, but check the ECG.`, q: {q: 'Why can haloperidol cause a picture like Parkinson disease?', o: ['It blocks D2 in the striatum', 'It kills the cells of the nigra', 'It opens the sodium channels', 'It blocks the release of GABA'], a: 'It blocks D2 in the striatum', w: 'It is reversible in most cases when the drug is stopped, though this can take months.'}},
  {h: 'Noradrenaline and serotonin', v: {f: 'nb-ser', cap: 'The raphe nuclei along the midline of the brainstem.'}, p: `**Noradrenaline**: "attention, something matters". The cells fire most in alert waking, less in light sleep, and are silent in **REM** sleep. A burst helps you switch to what is new. Too much is fear. Used in **ADHD** drugs, and blocked by propranolol in tremor and stage fright.

**Serotonin**: harder to put into one word. It takes part in mood, patience, sleep, appetite, pain and the gut. More than **90%** of it is in the **gut**. At least 14 receptors, so no simple story.

Is depression a lack of serotonin? SSRIs help many people. But a large review in 2022 found **no clear evidence** of low serotonin in depression. That a drug works by a path does not prove that the path was the cause. Aspirin helps headache, and headache is not a lack of aspirin.`, q: {q: 'SSRIs help in depression. What follows for the cause?', o: ['Nothing certain about the cause', 'Depression is a lack of serotonin', 'Depression is an excess of serotonin', 'Serotonin has no role in the brain'], a: 'Nothing certain about the cause', w: 'The way a treatment works and the cause of a disease are two questions.'}},
  {h: 'Acetylcholine and histamine', v: {f: 'nb-ach', cap: 'Acetylcholine from the basal forebrain to the cortex and the hippocampus.'}, p: `**Acetylcholine**: "look closely and learn". From the **basal forebrain** to cortex and hippocampus, from the **pons** to the thalamus. High in waking **and** in REM sleep. The cells die early in **Alzheimer** disease and even more in **Lewy body** dementia. Donepezil slows the breakdown of what is left.

**Histamine**: "stay awake". Old allergy tablets such as diphenhydramine enter the brain and make you sleepy.

! Many harmless-looking drugs **block acetylcholine**: old antihistamines, bladder tablets, amitriptyline. In an old person the result is confusion, dry mouth, full bladder and a fast pulse. Look at the drug list before you order a scan.`, q: {q: 'A woman of 84 is confused since she takes a tablet for her bladder. What is blocked?', o: ['Acetylcholine', 'Glutamate', 'Glycine', 'Dopamine'], a: 'Acetylcholine', w: 'Oxybutynin is a typical example. Stopping it may be the whole treatment.'}},
  {h: 'One table to keep', v: {f: 'nb-hist', cap: 'Histamine from the hypothalamus reaches the whole brain.'}, p: `| System | Too little | Too much |
| **Dopamine** | Parkinson, no drive | Psychosis, gambling |
| **Noradrenaline** | Sleepy, inattentive | Fear, tremor |
| **Serotonin** | Irritable, poor sleep (simplified) | Serotonin syndrome |
| **Acetylcholine** | Confusion, dry | Wet, slow pulse, cramps |
| **Histamine** | Sleepy | Awake, itching |

! **Serotonin syndrome** comes within hours after a new serotonin drug or a combination (SSRI with tramadol, linezolid, MAO inhibitors): restless, sweating, fever, and above all **clonus** and brisk reflexes in the legs. Stop the drugs, cool, benzodiazepine. In neuroleptic malignant syndrome the patient is **stiff as lead** and slow, and it comes over days.`}],
 k: ['Small nuclei, wide branches, slow receptors: they set how the brain works, not what it says.', 'Dopamine: worth the effort. Noradrenaline: attention. Acetylcholine: look and learn. Histamine: awake.', 'An effect of a drug does not prove the cause of the disease.', 'Look at the drug list: blocked acetylcholine confuses, blocked dopamine stiffens.'],
 x: [{q: 'Which system is silent in REM sleep?', o: ['Noradrenaline', 'Acetylcholine', 'Glutamate', 'GABA'], a: 'Noradrenaline', w: 'Serotonin is nearly silent as well, while acetylcholine is high.'},
  {q: 'Fever, sweating, clonus in the legs, two hours after tramadol was added to an SSRI. What is it?', o: ['Serotonin syndrome', 'Neuroleptic malignant syndrome', 'Myasthenic crisis', 'Meningitis by a virus'], a: 'Serotonin syndrome', w: 'The speed and the clonus point to it. Infection must still be considered.'},
  {q: 'Which cells are lost early in Alzheimer and Lewy body disease?', o: ['Basal forebrain, acetylcholine', 'Raphe nuclei, glycine', 'Tuberomammillary, dopamine', 'Retina, histamine'], a: 'Basal forebrain, acetylcholine', w: 'This is the reason for cholinesterase inhibitors.'}],
 r: [['OpenStax 3.2: Neurotransmitters made from amino acids', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/3-2-neurotransmitters-made-from-amino-acids'], ['Moncrieff et al. The serotonin theory of depression: a systematic umbrella review. Mol Psychiatry 2022', 'https://doi.org/10.1038/s41380-022-01661-0'], ['Hansen et al. Receptor maps of the human brain. Nat Neurosci 2022', 'https://doi.org/10.1038/s41593-022-01186-3']]},

{t: 'Peptides and hormones in the brain', m: 9, g: ['Compare small transmitters and peptides', 'Follow the stress axis', 'Judge claims about oxytocin'],
 s: [
  {h: 'Small and fast, large and slow', v: {f: 'nb-pept', cap: 'A peptide is made in the cell body and travels down the axon before it is released.'}, p: `| | Small transmitter | Peptide |
| **Made** | In the ending | In the cell body, from a gene |
| **Stored** | Small vesicles, near | Large vesicles, far |
| **Released by** | One spike | A burst of spikes |
| **After use** | Taken back | Cut up, new ones must travel |

Many neurons have **both**. With single spikes they release glutamate or GABA. Only when they fire hard, the peptide is added. So a peptide is often a mark for "this is serious".

There are more than a hundred. Names to know: **endorphin** and **enkephalin** (pain), **orexin** (wake, its loss is narcolepsy), **CGRP** (migraine), **substance P** (pain), **NPY** (hunger).`, q: {q: 'When is a peptide released?', o: ['When the cell fires in bursts', 'With each single weak spike', 'Only when the cell is resting', 'Only after the cell has died'], a: 'When the cell fires in bursts', w: 'The large vesicles lie farther from the membrane and need more calcium.'}},
  {h: 'The brain as a gland', v: {f: 'nb-oxy', cap: 'Oxytocin goes into the blood by the posterior pituitary and is also released inside the brain.'}, p: `The **hypothalamus** turns spikes into hormones, by two roads:

- **Posterior pituitary**: axons end at the blood vessels and release **oxytocin** and **vasopressin** directly.
- **Anterior pituitary**: small hormones travel in a private blood vessel and order the gland to release its own: ACTH, TSH, LH, FSH, growth hormone, prolactin. Dopamine is the **brake** on prolactin.

! After an injury, an operation near the pituitary or with a mass there: large amounts of thin urine and thirst mean **missing vasopressin** (central diabetes insipidus). The opposite, too much vasopressin (SIADH), gives a **low sodium** and confusion or seizures.`, q: {q: 'After pituitary surgery a patient passes 8 litres of pale urine. Which hormone is missing?', o: ['Vasopressin', 'Oxytocin', 'Prolactin', 'Cortisol'], a: 'Vasopressin', w: 'The kidney cannot keep water. Watch the sodium closely.'}},
  {h: 'The stress axis', v: {f: 'nb-hpa', cap: 'Hypothalamus, pituitary, adrenal gland, and the way back that switches it off.'}, p: `Danger starts two answers:
1. **Seconds**: the sympathetic system and adrenaline.
2. **Minutes**: the **HPA axis**. CRH from the hypothalamus, ACTH from the pituitary, **cortisol** from the adrenal gland.

Cortisol gives sugar and damps inflammation. Then it goes back to the brain, above all to the **hippocampus**, and says: enough. A loop that turns itself off.

Cortisol has a daily rhythm: highest about the time you wake, lowest around midnight.

! A patient who took steroids for weeks has a **sleeping** axis. Stop them suddenly, or add an infection or an operation, and he may collapse with low pressure and low sugar. Ask about steroids, also creams and injections. If in doubt give hydrocortisone.`, q: {q: 'Why must long steroid treatment end slowly?', o: ['The own axis has been switched off', 'The drug stays in the fat for years', 'The kidney cannot remove the drug', 'The pituitary has been destroyed'], a: 'The own axis has been switched off', w: 'Feedback has told the hypothalamus and pituitary to be quiet. They need time to wake.'}},
  {h: 'Hormones that change genes', v: {f: 'nb-gr', cap: 'Cortisol enters the cell, binds its receptor, goes to the nucleus and changes which genes are read.'}, p: `Steroid hormones pass through the membrane. Their receptor is **inside**. The pair goes to the nucleus and changes which genes are read. So the effect comes after hours and stays for days.

- **Cortisol**: a little sharpens memory, much for long harms the hippocampus. High-dose steroids can cause euphoria, sleeplessness, psychosis.
- **Oestrogen**: raises excitability. Some women with epilepsy have more seizures around the period (**catamenial** epilepsy). Progesterone calms, through a product that acts on GABA-A.
- **Thyroid hormone**: without it in the first months the brain does not develop normally. This is why every newborn is tested.`, q: {q: 'A drug acts through a receptor in the nucleus. When do you expect the main effect?', o: ['After hours to days', 'After one millisecond', 'After one second', 'Never in the brain'], a: 'After hours to days', w: 'New proteins must be made.'}},
  {h: 'The love hormone? Be careful', v: {lab: 'consc/maps/nets', s: 12, v: 1, cap: 'Side view of the brain. A nasal spray must get from the nose to deep places, and how much arrives is uncertain.'}, p: `Oxytocin starts **labour**, lets **milk** flow, and in voles helps form pairs. In people a nasal spray was said to raise trust. The first study, in 2005, was famous. Larger repeats did **not** find the effect.

Three reasons for care:
- Little of a nasal spray may reach the brain.
- Many early studies were small.
- In some studies it raised closeness to one's **own** group and not to others.

In autism a large trial in 2021 with children and teenagers, 290 people over 24 weeks, found **no benefit** on social behaviour.

The lesson is for all brain chemistry: **one molecule, one feeling** is nearly always wrong.`, q: {q: 'What did the large trial of oxytocin spray in autism show?', o: ['No clear benefit', 'A cure in most children', 'Better language only', 'A strong harm'], a: 'No clear benefit', w: 'Animal results and small studies had raised high hopes.'}}],
 k: ['Peptides need bursts, act slowly, and ride together with small transmitters.', 'Posterior pituitary: vasopressin and oxytocin. Anterior pituitary: ordered by the hypothalamus.', 'Cortisol switches itself off through the brain. Never stop long steroids suddenly.', 'One molecule, one feeling is nearly always wrong.'],
 x: [{q: 'Which peptide is missing in narcolepsy with cataplexy?', o: ['Orexin', 'CGRP', 'Endorphin', 'Substance P'], a: 'Orexin', w: 'The cells in the lateral hypothalamus are lost.'},
  {q: 'Sodium 118 and confusion in a woman with a lung tumour. Likely too much', o: ['vasopressin', 'oxytocin', 'dopamine', 'orexin'], a: 'vasopressin', w: 'SIADH. Correct slowly, because too fast a rise can damage the pons.'},
  {q: 'What turns the stress axis off?', o: ['Cortisol acting back on the brain', 'Adrenaline acting on the muscle', 'Insulin acting on the liver', 'Glutamate acting on the gland'], a: 'Cortisol acting back on the brain', w: 'Negative feedback at the hippocampus, hypothalamus and pituitary.'}],
 r: [['OpenStax 12.2: Neural mechanisms and circuitry of the stress response', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/12-2-neural-mechanisms-and-circuitry-of-the-stress-response'], ['Sikich et al. Intranasal oxytocin in children and adolescents with autism. N Engl J Med 2021', 'https://doi.org/10.1056/NEJMoa2103583'], ['Declerck et al. A registered replication study on oxytocin and trust. Nat Hum Behav 2020', 'https://doi.org/10.1038/s41562-020-0878-x']]},

{t: 'How drugs change the brain', m: 10, g: ['Say why a drug does or does not reach the brain', 'Read a concentration curve', 'Explain agonist, partial agonist, antagonist, tolerance'],
 s: [
  {h: 'Getting in', v: {f: 'nb-bbb', cap: 'The wall of the brain vessels: tight junctions, and the feet of astrocytes around it.'}, p: `The vessels of the brain have cells joined without gaps: the **blood-brain barrier**. Passes easily:

- **small**, **fat-soluble**, **without charge**: oxygen, alcohol, nicotine, anaesthetics.

Does not pass: proteins, charged and large molecules, most antibodies. And pumps such as **P-glycoprotein** throw many drugs out again.

Tricks:
- Use a **carrier**: dopamine cannot enter, **levodopa** can, through a gate for amino acids. Carbidopa stays outside and protects it from being used up in the body.
- Go **around**: into the CSF by lumbar puncture, as with nusinersen.
- **Inflammation** opens the barrier. So penicillin works in meningitis and hardly enters a healthy brain.`, q: {q: 'Why is levodopa given and not dopamine?', o: ['Dopamine cannot cross the barrier', 'Dopamine would act far too slowly', 'Levodopa is the stronger transmitter', 'Levodopa blocks the breakdown of GABA'], a: 'Dopamine cannot cross the barrier', w: 'Levodopa uses the carrier for large amino acids. A meal rich in protein competes for it.'}},
  {h: 'Up, down, and the window', v: {f: 'nb-plasma', cap: 'Three doses of one drug: too much, right, too little.'}, p: `Three numbers describe most drugs:

- **Half-life**: the time in which the level falls by half.
- **Steady state**: reached after about **five half-lives**, with equal doses. So do not judge a new dose too early.
- **Window**: between "does nothing" and "does harm".

Need it now? Give a **loading dose**. That is why status epilepticus gets a large first dose.

Most drugs behave simply: double dose, double level. **Phenytoin does not.** Its enzyme is nearly full at normal doses. A **small** step up can double the level. Signs: nystagmus, ataxia, then sleepiness.`, tool: {n: 'Try it: the dose lab', d: 'Raise phenytoin from 300 to 400 mg and watch.', h: 'lab.html#nsci/dose/phen'}, q: {q: 'A drug has a half-life of 24 hours. When do you check the level after a change of dose?', o: ['After about 5 days', 'After about 5 hours', 'After about 5 weeks', 'On the same evening'], a: 'After about 5 days', w: 'Five half-lives bring you close to the steady state.'}},
  {h: 'Key, half key, broken key', v: {f: 'nb-lig', cap: 'Partial agonist, agonist, antagonist and inverse agonist at the same receptor.'}, p: `| Type | Does | Example |
| **Agonist** | Opens fully | Morphine |
| **Partial agonist** | Opens a little, also blocks others | Aripiprazole, buprenorphine |
| **Antagonist** | Sits there, does nothing itself | Naloxone, haloperidol |
| **Allosteric** | Binds elsewhere, helps the real key | Benzodiazepines |

A **partial** agonist is a stabiliser. Where there is much transmitter it lowers the effect, where there is little it raises it.

! Opioid poisoning: pinpoint pupils, slow breathing, coma. **Naloxone** throws morphine off the receptor. But it lasts about an hour, and many opioids last longer. Watch the patient, he can stop breathing again.`, q: {q: 'A patient wakes after naloxone. Why must he stay?', o: ['Naloxone wears off before the opioid', 'Naloxone damages the liver badly', 'Naloxone makes him addicted at once', 'The opioid turns into another drug'], a: 'Naloxone wears off before the opioid', w: 'The antagonist leaves, the opioid is still there.'}},
  {h: 'Where in the synapse', v: {f: 'nb-sites', cap: 'Eight places where a drug can act on one synapse.'}, p: `One synapse, many targets:

1. **Making**: carbidopa, levodopa.
2. **Packing**: tetrabenazine empties vesicles of dopamine. Used in chorea.
3. **Release**: levetiracetam binds the vesicle protein SV2A. Botulinum.
4. **Receptor**: see above.
5. **Taking back**: SSRI, cocaine, methylphenidate.
6. **Breaking down**: MAO-B blockers (rasagiline), donepezil.

Ask for each new drug: **which place, which transmitter, which region?** Then you can guess effects and side effects without learning lists.

And remember the placebo: in many trials for depression and pain the placebo group improves clearly as well. In Parkinson disease a placebo can release **real dopamine** in the striatum, as PET showed.`, q: {q: 'Tetrabenazine empties vesicles of dopamine. Which side effect fits?', o: ['Slowness and low mood', 'Chorea and high drive', 'Seizures and fever', 'Loss of smell'], a: 'Slowness and low mood', w: 'It treats chorea and can cause parkinsonism and depression. Ask about suicidal thoughts.'}},
  {h: 'The brain answers back', v: {f: 'nb-tol', cap: 'Tolerance: after repeated use more drug is needed for the same effect.'}, p: `A cell that is pushed pushes back.

- **Tolerance**: fewer receptors, weaker coupling. The same dose does less. Not for all effects: with opioids, tolerance to **constipation** hardly comes.
- **Withdrawal**: the drug is gone, the counter-push is still there. So you see the **opposite** of the drug.

| Stopped | Seen |
| Alcohol, benzodiazepines | Tremor, seizures, delirium |
| Opioids | Pain, diarrhoea, wide pupils |
| Baclofen | Cramps, fever |
| Antidepressants | Dizzy, electric shocks |

! Alcohol withdrawal can **kill**: seizures after 6 to 48 hours, delirium after 2 to 4 days. Benzodiazepine, and **thiamine before glucose**. A drug for the brain is stopped slowly unless there is a strong reason.`}],
 k: ['Small, fat-soluble and uncharged gets in. Levodopa uses a carrier.', 'Steady state after five half-lives. Phenytoin rises out of proportion.', 'Full, partial, blocker, helper: four ways to act on one receptor.', 'Withdrawal looks like the opposite of the drug.'],
 x: [{q: 'Phenytoin 300 mg gives a level of 10. With 400 mg you find 32 and the patient staggers. Why?', o: ['The enzyme is full', 'The kidney has failed', 'The tablets were mixed up', 'The barrier has opened'], a: 'The enzyme is full', w: 'Above this point the level climbs steeply with small steps.'},
  {q: 'Which drug class helps GABA but does not replace it?', o: ['Benzodiazepines', 'Opioids', 'SSRIs', 'MAO-B blockers'], a: 'Benzodiazepines', w: 'They bind at another place of the GABA-A receptor.'},
  {q: 'A man sees insects and shakes on his third day in hospital. What did you forget to ask?', o: ['Alcohol', 'Travel', 'Family history', 'Vaccination'], a: 'Alcohol', w: 'Delirium tremens typically starts two to four days after the last drink.'}],
 r: [['OpenStax 14.1: Basic principles of pharmacology', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/14-1-basic-principles-of-pharmacology'], ['de la Fuente-Fernandez et al. Expectation and dopamine release: the placebo effect in Parkinson disease. Science 2001', 'https://doi.org/10.1126/science.1060937']]}
]});
window.COURSES.nsci.units.push({n: 'Support and growth', d: 'The other half of the cells, how a brain is built, and what happens when it ages or is hurt.', l: [
{t: 'Glia, energy and the barrier', m: 10, g: ['Give each glial cell its job', 'Explain how activity calls for blood', 'Say what opens the barrier and why it matters'],
 s: [
  {h: 'Not glue', v: {f: 'nb-glia', cap: 'Astrocytes, microglia, oligodendrocytes, and Schwann cells of the nerves.'}, p: `"Glia" means glue. For a century they were seen as filling. In the human brain they are about **as many** as the neurons, and nothing works without them.

| Cell | Job | When it fails |
| **Astrocyte** | Cleans, feeds, controls blood | Swelling, scar, glioma |
| **Oligodendrocyte** | Myelin in brain and cord | Multiple sclerosis |
| **Schwann cell** | Myelin in nerves | Guillain-Barré |
| **Microglia** | Immune cell, prunes synapses | Inflammation |
| **Ependyma** | Lines the ventricles | Ependymoma |

Myelin is not finished in childhood. Practice, such as learning to juggle or play the piano, changes white matter in adults too.`, q: {q: 'Which cell is attacked first in multiple sclerosis?', o: ['The oligodendrocyte and its myelin', 'The Schwann cell and its myelin', 'The ependyma and its cilia', 'The red cell in the vessel'], a: 'The oligodendrocyte and its myelin', w: 'Nerves outside the brain and cord are spared, because Schwann cells make their myelin.'}},
  {h: 'Astrocytes keep order', v: {f: 'nb-astro', cap: 'Left: an astrocyte around a synapse. Right: its feet on the wall of a vessel.'}, p: `One astrocyte touches up to two million synapses in man. Its daily work:

- **Glutamate** out of the gap.
- **Potassium** out of the space. Each spike leaves some outside. Too much makes all cells fire.
- **Water** through channels called **aquaporin-4**, mostly at its feet on the vessels.
- **Sugar** from the blood to hungry neurons.

! Antibodies against aquaporin-4 cause **neuromyelitis optica**: severe optic neuritis, a long lesion in the cord, hiccups or vomiting for days. It looks like multiple sclerosis, but some MS drugs make it **worse**. Send the antibody.`, q: {q: 'Vomiting for two weeks, then a long cord lesion over four vertebrae. Which antibody do you send?', o: ['Aquaporin-4', 'Acetylcholine receptor', 'GAD', 'NMDA receptor'], a: 'Aquaporin-4', w: 'The vomiting centre in the medulla, the area postrema, is rich in this water channel. Ask for MOG antibodies too.'}},
  {h: 'Hungry, with an empty cupboard', v: {f: 'dm-svpet', cap: 'PET with labelled sugar (FDG). Areas that burn much sugar are bright. Here both temporal poles are dark by disease (arrows).'}, p: `The brain has almost no store. When the heart stops, consciousness is gone in about **10 seconds**, and cells begin to die within minutes.

- **Fuel**: glucose, through the carrier **GLUT1**. In long fasting, **ketones**.
- **Supply on demand**: active areas send signals, arteries widen within a second or two, and more blood comes than is used. This extra is what **fMRI** sees.

If the gene for GLUT1 is faulty, a child has seizures and a **low sugar in the CSF** with normal blood sugar. The **ketogenic diet** goes around the lock and is the treatment.

! Every confused, seizing or paralysed patient gets a **finger-prick glucose** first. Low sugar can imitate a stroke.`, q: {q: 'A child has seizures, blood sugar 90, CSF sugar 30, no infection. Which treatment fits?', o: ['Ketogenic diet', 'More sweets', 'Insulin', 'Antibiotics'], a: 'Ketogenic diet', w: 'GLUT1 deficiency: glucose cannot get in, ketones can.'}},
  {h: 'The barrier and the wash', v: {f: 'in-ring-gbm', cap: 'Contrast has leaked into the rim of a glioblastoma. Here the barrier is open.'}, p: `The barrier fails in tumours, inflammation, stroke and very high blood pressure. On MRI, **contrast** then leaks out and the lesion is bright. So "enhancement" means: **the wall is open here**.

How is waste removed? In 2012 the **glymphatic** idea appeared: CSF runs along arteries into the tissue and takes waste out along veins, mostly in **sleep**. It became famous.

It is not settled. A study in mice in 2024 found that clearance was **lower** in sleep and anaesthesia. Others defend the first result and criticise the method. What stands: there is exchange between CSF and tissue, and lymph vessels do exist in the **dura**.`, q: {q: 'A lesion enhances with contrast. What does this tell you directly?', o: ['The blood-brain barrier is open', 'The lesion is a cancer', 'The lesion is very old', 'The tissue has no blood'], a: 'The blood-brain barrier is open', w: 'Tumour, abscess, fresh MS plaque and subacute stroke can all do this.'}},
  {h: 'Microglia: guard and gardener', v: {f: 'nb-micro', cap: 'Microglia watch, touch synapses, eat debris and send signals.'}, p: `Microglia come from the **yolk sac** before birth, not from the other brain cells. They move their arms all the time and check every corner within hours.

- In development they **eat weak synapses**, marked with complement proteins.
- After damage they clean, and call for help.
- If they do not calm down, they harm.

Genes for the risk of late **Alzheimer** disease, above all **TREM2**, are active mainly in microglia. So the disease is not only a matter of neurons.

! They also react to infection of the body. An old person with a urine infection may become confused although no germ is in the brain. Signals cross the barrier, and the brain answers.`}],
 k: ['About as many glia as neurons, each kind with its own disease.', 'Astrocytes remove glutamate, potassium and water. Aquaporin-4 antibodies cause NMO.', 'No store: 10 seconds without blood and consciousness is lost. Check glucose first.', 'Enhancement means an open barrier. The washing in sleep is debated.'],
 x: [{q: 'What does fMRI measure in the end?', o: ['Extra blood that activity calls for', 'The electric field of each spike', 'The sugar inside the neurons', 'The number of glial cells'], a: 'Extra blood that activity calls for', w: 'Neurovascular coupling brings more oxygen than is used.'},
  {q: 'Where do microglia come from?', o: ['The yolk sac', 'The neural tube', 'The neural crest', 'The bone marrow of adults'], a: 'The yolk sac', w: 'They enter the brain early and renew themselves there.'},
  {q: 'A man with diabetes has sudden right weakness and cannot speak. First test at the bedside?', o: ['Blood glucose', 'Lumbar puncture', 'EEG', 'Nerve conduction'], a: 'Blood glucose', w: 'It takes ten seconds and can change everything. Then CT without delay.'}],
 r: [['OpenStax 1.1: Building a nervous system', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/1-1-building-a-nervous-system'], ['von Bartheld et al. The search for true numbers of neurons and glial cells. J Comp Neurol 2016', 'https://doi.org/10.1002/cne.24040'], ['Miao et al. Brain clearance is reduced during sleep and anesthesia. Nat Neurosci 2024', 'https://doi.org/10.1038/s41593-024-01638-y']]},

{t: 'How a brain is built', m: 11, g: ['Follow the steps from plate to cortex', 'Explain pruning and critical periods', 'Link each step to a disorder'],
 s: [
  {h: 'A plate becomes a tube', v: {f: 'nb-neur', cap: 'The neural plate folds, the edges meet, the tube closes.'}, p: `In the **third week** a strip of outer skin is told to become brain. It folds, and the edges meet. By day **28** the tube is closed. Many women do not yet know that they are pregnant.

- Open at the **tail** end: **spina bifida**.
- Open at the **head** end: **anencephaly**.

! **Folic acid** before conception prevents most of these defects: 0.4 mg a day for every woman who may become pregnant, more (often 4 to 5 mg) after an affected child. **Valproate** raises the risk of malformations to about **one in ten** and harms later learning. Do not start it in a girl or woman who can become pregnant if there is any other way.

Cells from the edges, the **neural crest**, wander off and become nerve ganglia, pigment cells and parts of the face.`, q: {q: 'Why is folic acid too late when the pregnancy test is positive?', o: ['The tube closes by day 28', 'The stomach cannot absorb it then', 'The tube closes in month six', 'It works only on the father'], a: 'The tube closes by day 28', w: 'It must be in the body before conception.'}},
  {h: 'Born below, climb up', v: {f: 'nb-cort', cap: 'Cortex of a mouse before birth. Each new group of neurons climbs past the older ones.'}, p: `Neurons are born deep, at the **ventricle**, and climb along the long fibres of **radial glia** to the surface. The cortex is built **inside-out**: the first ones stay deep, later ones pass them. Inhibitory cells come from another place and travel **sideways**.

Most neurons of your cortex were born before the middle of pregnancy. At the peak it is some 200,000 each minute.

If the climb fails:
- **Lissencephaly**: smooth brain, severe seizures.
- **Heterotopia**: grey matter in the wrong place. Seizures often begin in the teens.
- **Focal cortical dysplasia**: a frequent cause of epilepsy that medicines do not stop. Easy to overlook on MRI, and surgery can cure.`, q: {q: 'Which neurons of the cortex are the youngest?', o: ['Those near the surface', 'Those nearest the ventricle', 'Those in the deepest layer', 'All have the same age'], a: 'Those near the surface', w: 'Later neurons climb past the earlier ones. Only the outermost layer is an exception.'}},
  {h: 'Finding the way', v: {f: 'nb-guide', cap: 'The tip of a growing axon reads signals that attract it or push it away.'}, p: `Each axon has a moving hand at its tip, the **growth cone**. It feels its way by signals:
- **netrin**: come here,
- **slit** and **semaphorin**: go away,
- **contact** with other cells.

So fibres cross the midline at the right place, once, and never return. In a rare defect of the slit receptor (ROBO3) the pyramidal tract does not cross, and the eyes cannot look sideways.

Then selection starts. **Far more** neurons are made than needed. Each must win a little of a growth factor, such as **NGF**, from its target. Those that do not get it kill themselves in an orderly way, by **apoptosis**.`, q: {q: 'Why do many healthy neurons die before birth?', o: ['They did not win enough growth factor', 'They were infected by a virus', 'The mother had too little iron', 'They had too many vesicles'], a: 'They did not win enough growth factor', w: 'In this way the number of neurons fits the size of the target.'}},
  {h: 'Too many, then fewer', v: {f: 'nb-prune', cap: 'Number of synapses in three areas. Vision peaks in the first year, the prefrontal cortex later, and it is pruned into adolescence.'}, p: `After birth **synapses** explode, and then they are cut back. Rule of the game: cells that fire **together** keep their contact, the others lose it.

- **Visual** cortex: peak in the first year.
- **Prefrontal** cortex: peak in childhood, pruning through the teens and into the twenties.
- **Myelin** follows the same order, back to front.

So a teenager has a full engine of reward and emotion and brakes that are still being built.

Is pruning wrong in illness? In **schizophrenia**, which often starts at this age, a gene that marks synapses for removal (complement **C4**) raises the risk. In some forms of **autism** there may be too many contacts. Both are ideas with support, not proven causes.`, q: {q: 'Which area finishes last?', o: ['Prefrontal cortex', 'Visual cortex', 'Brainstem', 'Primary motor cortex'], a: 'Prefrontal cortex', w: 'It matures into the twenties.'}},
  {h: 'Windows that close', v: {f: 'nb-corr', cap: 'Inputs that fire together win. Weak and lonely inputs are removed.'}, p: `In the 1960s Hubel and Wiesel closed **one eye** of kittens for some weeks. Afterwards the eye was healthy, but the cortex no longer listened to it. In an **adult** cat the same did nothing. This is a **critical period**.

It opens when inhibitory cells mature. It closes when nets of sugar and protein form around them.

For you this means:
- **Cataract at birth**: operate within weeks.
- **Squint or unequal glasses**: cover the good eye early, best before the age of 7. Otherwise **amblyopia** stays.
- **Deafness**: a cochlear implant works best in the first years.
- **Neglect** in the first two years: placement in a good family **early** repairs more than late.

! White reflex in the eye of a baby: refer **today**. Cataract or retinoblastoma.`, q: {q: 'Why does covering the good eye help in amblyopia?', o: ['The weak eye gets cortex again', 'The good eye must take a rest', 'The lens becomes clear again', 'The squint muscle grows back'], a: 'The weak eye gets cortex again', w: 'The two eyes compete for space in the visual cortex while the window is open.'}}],
 k: ['The tube closes by day 28: folic acid before conception, no valproate if avoidable.', 'The cortex is built inside-out. Errors of the climb cause epilepsy.', 'Too many cells and synapses are made, then use decides which stay.', 'Critical periods: cataract, squint and deafness cannot wait.'],
 x: [{q: 'A girl of 15 has her first seizures. MRI shows grey matter lining the ventricles. What went wrong?', o: ['The migration of neurons', 'The closure of the tube', 'The pruning of synapses', 'The making of myelin'], a: 'The migration of neurons', w: 'Periventricular heterotopia: cells that never left their birthplace.'},
  {q: 'Which medicine should be avoided most in a woman who may become pregnant?', o: ['Valproate', 'Lamotrigine', 'Levetiracetam', 'Paracetamol'], a: 'Valproate', w: 'Malformations in about one in ten, and lower school results.'},
  {q: 'An adult loses sight in one eye for a month by a cataract. After surgery the cortex', o: ['still works for this eye', 'has forgotten this eye', 'must be trained for years', 'sees only black and white'], a: 'still works for this eye', w: 'The critical period is over, for better and for worse.'}],
 r: [['OpenStax 5.3: Synapse formation and maturation', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/5-3-synapse-formation-and-maturation'], ['OpenStax 5.4: Experience dependent plasticity', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/5-4-experience-dependent-plasticity'], ['Sekar et al. Schizophrenia risk from complex variation of complement component 4. Nature 2016', 'https://doi.org/10.1038/nature16549'], ['Hubel and Wiesel. The period of susceptibility to unilateral eye closure in kittens. J Physiol 1970', 'https://doi.org/10.1113/jphysiol.1970.sp009022']]},

{t: 'Ageing, death and recovery of neurons', m: 10, g: ['Separate normal ageing from disease', 'Name the protein behind each degeneration', 'Say what recovers and what does not'],
 s: [
  {h: 'Normal ageing', v: {f: 'dm-mta0', cap: 'Hippocampi without shrinkage (grade 0) in an older person of a population study.'}, p: `Healthy ageing does **not** kill masses of neurons, as people once believed. What changes:

- **Synapses** and dendrites become fewer, above all in the prefrontal cortex.
- **White matter** wears: small vessels, thin myelin. Thinking becomes slower.
- The brain shrinks by a few tenths of a percent each year after 60.

Slower speed and searching for names: normal. Word knowledge and judgement stay or grow.

Not normal: getting lost on a known way, asking the same question again and again, needing help with money.

! The question that separates best: "**Can he still do alone what he did two years ago?**" Ask the family, not only the patient.`, q: {q: 'Which change at 75 is not part of normal ageing?', o: ['Getting lost near home', 'Slower mental arithmetic', 'Searching for a name', 'Needing longer to learn'], a: 'Getting lost near home', w: 'Loss of function in daily life points to disease.'}},
  {h: 'Misfolded proteins', v: {f: 'nb-alz', cap: 'Alzheimer disease: shrinkage, amyloid plaques outside the cells, tau tangles inside.'}, p: `Nearly all degenerations have a protein that folds wrongly and clumps:

| Protein | Disease |
| **Amyloid and tau** | Alzheimer |
| **Tau alone** | PSP, CBD, some frontotemporal dementia |
| **Alpha-synuclein** | Parkinson, Lewy body, MSA |
| **TDP-43** | Motor neuron disease, frontotemporal dementia |
| **Huntingtin** | Huntington |
| **Prion protein** | Creutzfeldt-Jakob |

Two ideas explain much:
- **Spread**: a wrong protein makes its neighbour wrong, from cell to cell along fibres. So each disease follows a path.
- **Selective weakness**: the same protein is in all cells, but only some die. Large, busy cells with long axons go first.`, q: {q: 'Parkinson disease, Lewy body dementia and MSA share which protein?', o: ['Alpha-synuclein', 'TDP-43', 'Huntingtin', 'Prion protein'], a: 'Alpha-synuclein', w: 'They are called synucleinopathies. REM sleep behaviour disorder can come years before.'}},
  {h: 'Two ways to die', v: {f: 'dm-plaques', cap: 'Plaques and tangles under the microscope. The process starts many years before the first symptom.'}, p: `- **Necrosis**: sudden, no energy, the cell bursts and its contents inflame the neighbours. The **core** of a stroke, minutes.
- **Apoptosis**: orderly, the cell packs itself and is eaten silently. Hours to days, in the rim around a stroke, and in development.

Between them lies the **penumbra**: silent but alive. In a typical large stroke about **1.9 million neurons** die each minute without treatment. This is why an ambulance drives fast.

Slow disease gives another picture. In Alzheimer disease amyloid rises some **15 to 20 years** before memory fails. Antibodies that remove it (lecanemab, donanemab) slow decline by about a quarter to a third over 18 months, with a risk of brain swelling and bleeding. A start, not a cure.`, q: {q: 'What is the penumbra?', o: ['Tissue that is silent but still alive', 'Tissue that has burst and is dead', 'The scar after one year', 'The normal side of the brain'], a: 'Tissue that is silent but still alive', w: 'It can be saved by opening the vessel.'}},
  {h: 'Why nerves regrow and the cord does not', v: {f: 'nb-ms', cap: 'Damaged myelin slows and blocks the signal. In MS part of the myelin can be rebuilt.'}, p: `| | Nerve | Brain and cord |
| **Cut axon** | Grows about **1 mm a day** | Hardly grows |
| **Helpers** | Schwann cells build a road | Myelin debris says stop |
| **Scar** | Small | Dense, by astrocytes |

Nogo and other proteins of central myelin **block** growth. An antibody against Nogo-A was tested in new cervical cord injury: the main result was negative, with a hint of benefit in incomplete injuries.

Are new neurons born in adults? In many animals yes, in the **hippocampus**. In man it is disputed since 2018. A study in Science in 2025 found dividing precursor cells in adults, with great differences between people. How much they matter is open.

! A nerve is cut 20 cm away from its muscle: count about **200 days**. Tell the patient at the start.`, q: {q: 'How fast does a cut nerve regrow?', o: ['About 1 mm a day', 'About 1 cm a day', 'About 1 mm a year', 'It never regrows'], a: 'About 1 mm a day', w: 'This number tells you when to expect the first movement.'}},
  {h: 'The brain takes another road', v: {f: 'os-homun', cap: 'Maps of the body are not fixed. Neighbours take over an area that has lost its input.'}, p: `After a stroke neurons do not come back. People do recover, and most of it comes in the **first three months**:

1. Swelling goes and silent tissue wakes up.
2. Neighbouring areas and old side paths take over.
3. **Practice** tells the brain which new contacts to keep.

What helps: **many repeats** of real tasks. Tying the good hand for some hours a day helps patients who can already move the weak one a little.

What does not: in the large AVERT trial very early and very frequent getting up in the first 24 hours gave **worse** results than usual care. More is not always better.

! Reorganisation can hurt too: **phantom pain** after amputation is linked to it, though the exact cause is debated.`}],
 k: ['Ageing slows; disease takes away what a person could do alone.', 'Each degeneration has a protein, and it spreads along connections.', 'Core: minutes. Penumbra: hours. Alzheimer: decades.', 'Nerves regrow 1 mm a day, the cord does not. Recovery after stroke needs practice, most in three months.'],
 x: [{q: 'Which protein links motor neuron disease and frontotemporal dementia?', o: ['TDP-43', 'Amyloid', 'Alpha-synuclein', 'Aquaporin-4'], a: 'TDP-43', w: 'Ask patients with one disease for signs of the other.'},
  {q: 'Why does a cut in the spinal cord not heal like a cut in a nerve?', o: ['The surroundings block growth', 'The neurons are too young', 'There is no blood in the cord', 'The axons grow too fast'], a: 'The surroundings block growth', w: 'Myelin proteins, a dense scar, and a weaker growth program.'},
  {q: 'What is the strongest tool for recovery after stroke that we have?', o: ['Repeated practice of real tasks', 'Complete rest for three months', 'High doses of vitamins', 'Getting up every hour on day one'], a: 'Repeated practice of real tasks', w: 'Use strengthens the new paths.'}],
 r: [['Saver. Time is brain, quantified. Stroke 2006', 'https://doi.org/10.1161/01.STR.0000196957.55928.ab'], ['van Dyck et al. Lecanemab in early Alzheimer disease. N Engl J Med 2023', 'https://doi.org/10.1056/NEJMoa2212948'], ['AVERT: Efficacy and safety of very early mobilisation after stroke. Lancet 2015', 'https://doi.org/10.1016/S0140-6736(15)60690-0'], ['Dumitru et al. Identification of proliferating neural progenitors in the adult human hippocampus. Science 2025', 'https://doi.org/10.1126/science.adu9575']]}
]});
window.COURSES.nsci.units.push({n: 'Sensing', d: 'How light, sound, touch and molecules become spikes, and how spikes become a world.', l: [
{t: 'How the brain codes information', m: 10, g: ['Name four ways to code with spikes', 'Define a receptive field', 'Explain why the brain reports changes'],
 s: [
  {h: 'All spikes look the same', v: {f: 'nb-cells', cap: 'Real neurons. The height of a spike tells nothing. The number and the times do.'}, p: `Light, sound and pain all arrive as the same spikes. How does the brain know which is which?

| Code | Means | Example |
| **Line** | **Which** fibre is active | Optic nerve = light |
| **Rate** | **How many** spikes | Stronger pressure |
| **Timing** | **When** exactly | Where a sound comes from |
| **Population** | The **pattern** over many cells | Direction of an arm |

The first explains strange things. Press on the closed eye and you **see** a ring. Hit the ulnar nerve and the little **finger** tingles. The brain trusts the line and not the cause.`, q: {q: 'Why do you see light when you press on your closed eye?', o: ['The optic nerve always means light', 'Pressure creates light in the lens', 'The skin of the lid has light cells', 'The brain remembers the last picture'], a: 'The optic nerve always means light', w: 'This is the labelled line. Whatever excites the fibre, the message is the same.'}},
  {h: 'The receptive field', v: {f: 'nb-rgc', cap: 'Two ganglion cells of the retina and their spikes to light and dark in the centre and around it.'}, p: `Each sensory cell watches a small window of the world. This window is its **receptive field**: the place where a stimulus changes its firing.

- **Small** field: fine detail. Fingertip, lips, centre of sight.
- **Large** field: coarse, but sensitive. Back, edge of sight.

Most fields have a **centre** and a **surround** that do the opposite. Neighbours hold each other down. This is **lateral inhibition**. So a cell answers best to an **edge**, and hardly to an even surface. Edges are where the news is.`, tool: {n: 'Try it: find the field', d: 'Move a light and listen to one cell, as Hubel and Wiesel did.', h: 'lab.html#nsci/rf/on'}, q: {q: 'A cell with centre and surround is lit over its whole field. It answers', o: ['hardly at all', 'with its maximum', 'only with a delay', 'by dying slowly'], a: 'hardly at all', w: 'Centre and surround cancel each other out. There is no edge in the field.'}},
  {h: 'News, not facts', v: {f: 'nb-mech', cap: 'Four touch receptors. Below: two keep firing while the skin is pressed, two fire only at the start and the end.'}, p: `You do not feel your clothes. Receptors **adapt**:

- **Slow** ones keep firing as long as the pressure lasts: shape, weight.
- **Fast** ones fire only at the start and the end: touch, slip, vibration.

The same happens in the whole brain. Constant things fade, changes stand out. This saves energy. Spikes are expensive, and a good code uses few of them.

Adaptation also shifts the **scale**. Your eye works in starlight and in the desert sun, which differ about a billion times. A single cell can only fire from 0 to some hundred spikes per second. So it measures against the **recent average** and not in absolute numbers.`, q: {q: 'Why do you stop feeling your watch?', o: ['The receptors and the brain adapt', 'The nerve under it has died', 'The skin becomes numb and cold', 'The watch becomes lighter'], a: 'The receptors and the brain adapt', w: 'Pain is an exception: it adapts little, and that is useful.'}},
  {h: 'Maps', v: {f: 'os-homun', cap: 'The map of the body in the sensory strip. Lips and hand are large because their fields are small and many.'}, p: `Neighbours in the world stay neighbours in the brain:

- **Body map** in the sensory strip.
- **Map of the field of view** in V1. The centre takes a large part of it.
- **Map of pitch** in the auditory cortex.

The map is not true to size. It gives space by **importance** and by **use**. In people who read Braille, the area of the reading finger is larger.

Why maps? Short wires. Cells that must compare their signals lie side by side.

! Maps make the exam work. Numb **lip and thumb** together: they are neighbours in the cortex and in the thalamus, so think of a small stroke there, and not of two nerves.`, q: {q: 'Numbness of the corner of the mouth and the same hand, sudden. Where is the lesion most likely?', o: ['Thalamus or cortex', 'Two separate nerves', 'The cervical cord', 'The brachial plexus'], a: 'Thalamus or cortex', w: 'Cheiro-oral syndrome: the two areas are neighbours in the map.'}},
  {h: 'Reading the code', v: {f: 'nb-conn', cap: 'Several simple fields in a row make a new field that answers to a bar.'}, p: `Cells in the motor cortex each like one direction, but broadly. One cell is a poor guide. Add up **hundreds**, each pulling to its own side with the strength of its firing, and the sum points exactly where the arm will go. This is a **population vector**.

This is more than theory. People with paralysis have small electrode plates in the motor cortex. A computer reads the pattern and moves a cursor or a robot arm. Since 2023 such devices turned the **attempt to speak** into text at 62 to 78 words per minute. Normal speech is about 150.

So we can **read** some of the code. To know what it means for the brain itself is the larger question.`, q: {q: 'Why is a group of cells a better guide than one cell?', o: ['Each cell is broadly tuned and noisy', 'One cell cannot fire more than once', 'A group needs less energy than one', 'Single cells fire only during sleep'], a: 'Each cell is broadly tuned and noisy', w: 'Averaging over many cells removes the noise and sharpens the answer.'}}],
 k: ['Line, rate, timing, population: four codes, used together.', 'A receptive field is the window of a cell. Centre and surround make it an edge detector.', 'Neurons report changes and measure against the recent average.', 'Maps give space by importance. Mouth and hand together point to cortex or thalamus.'],
 x: [{q: 'Which code tells you that a sound comes from the left?', o: ['Timing between the ears', 'The height of the spikes', 'The colour of the fibres', 'The number of hair cells'], a: 'Timing between the ears', w: 'Differences of less than a thousandth of a second are used.'},
  {q: 'What does lateral inhibition do?', o: ['It sharpens edges', 'It makes everything brighter', 'It slows the nerve', 'It removes colour'], a: 'It sharpens edges', w: 'Each active cell holds its neighbours down.'},
  {q: 'Why is the hand so large in the body map?', o: ['It has many small receptive fields', 'It is the largest part of the body', 'It lies nearest to the brain', 'It has the thickest skin'], a: 'It has many small receptive fields', w: 'More fibres need more cortex.'}],
 r: [['OpenStax 9.1: Somatosensory receptors', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/9-1-somatosensory-receptors'], ['Georgopoulos et al. Neuronal population coding of movement direction. Science 1986', 'https://doi.org/10.1126/science.3749885'], ['Willett et al. A high-performance speech neuroprosthesis. Nature 2023', 'https://doi.org/10.1038/s41586-023-06377-x'], ['Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control. Nature 2023', 'https://doi.org/10.1038/s41586-023-06443-4']]},

{t: 'Vision: from light to edges, colour and motion', m: 11, g: ['Follow one photon to one spike', 'Explain colour vision and its failure', 'Describe what V1 adds'],
 s: [
  {h: 'The retina is brain', v: {f: 'nb-retina', cap: 'Light passes all layers before it reaches the rods and cones at the back.'}, p: `The retina grows out of the brain and has the same kind of circuits.

| | Rods | Cones |
| **Number** | 120 million | 6 million |
| **Where** | Everywhere but the centre | Dense in the **fovea** |
| **Light** | Night, single photons | Day |
| **Colour** | No | Yes |

All this goes through about **one million** fibres of the optic nerve. So the eye must **compress**: in the centre nearly one cone per fibre, at the edge hundreds of rods share one.

! Look slightly **beside** a faint star and it appears. The centre has no rods. And in an old person who cannot read but walks well, think of the **macula**. One who bumps into things but reads well: **glaucoma** or retinitis pigmentosa.`, q: {q: 'A man reads the smallest line but falls over chairs. Which part of the retina has failed?', o: ['The edge', 'The fovea', 'The blind spot', 'The macula only'], a: 'The edge', w: 'Tunnel vision. Check the pressure, the optic disc and the field.'}},
  {h: 'Light switches off', v: {f: 'nb-rod', cap: 'A flash makes the rod more negative. The stronger the flash, the deeper the curve.'}, p: `Here is a surprise. Photoreceptors are **active in the dark** and light **calms** them.

1. In the dark a messenger, **cGMP**, holds sodium channels open.
2. Light bends **retinal**, a form of **vitamin A**, inside rhodopsin.
3. An enzyme destroys cGMP. Channels close.
4. The cell becomes more negative and releases **less** glutamate.

One photon stops about a million sodium ions. That is why a rod can report a single photon.

The next cells turn the sign around: **on** cells like light, **off** cells like dark.

! Lack of **vitamin A** begins with **night blindness**. In poor regions it is a leading cause of blindness in children. Think of it after bowel surgery too.`, q: {q: 'What does a rod do when light hits it?', o: ['It releases less glutamate', 'It fires many more spikes', 'It opens its sodium channels', 'It releases more dopamine'], a: 'It releases less glutamate', w: 'Rods and cones make no spikes at all. They change their release smoothly.'}},
  {h: 'Three cones, millions of colours', v: {f: 'nb-oppo', cap: 'Opponent cells: red against green, yellow against blue.'}, p: `One cone cannot see colour. It reports only "more or less". Colour is the **comparison** of three: long, medium and short wavelengths.

Ganglion cells compute differences: **red against green**, **blue against yellow**. So you can imagine a bluish green but never a reddish green. And if you stare at yellow and look away, you see **blue**.

- **Red-green weakness**: about **8% of men**, 0.5% of women. The genes lie on the **X** chromosome.
- Optic neuritis takes colour away **early**. Hold up a red cap: "It looks washed out on this side."

! New red weakness in one eye with pain on movement: **optic neuritis** until shown otherwise. Check the pupils for a relative afferent defect.`, q: {q: 'Why does a red bottle top look pale to one eye in optic neuritis?', o: ['The nerve carries less signal from this eye', 'The lens of this eye has become yellow', 'The cones of this eye have changed type', 'The other eye has become too strong'], a: 'The nerve carries less signal from this eye', w: 'Small fibres for colour and the centre suffer early.'}},
  {h: 'V1 likes lines', v: {f: 'nb-simple', cap: 'Fields of simple cells in V1: long stripes, each with its own direction.'}, p: `In 1958 Hubel and Wiesel showed spots to a cat, and the cell was silent. Then the **edge** of a glass slide moved over the screen, and the cell fired like a machine gun.

- **Simple cells**: a bar at one place, one angle. Built from on-centre cells in a row.
- **Complex cells**: the angle matters, the exact place does not. Many want movement in **one direction**.

V1 is ordered: cells of one angle stand in a **column**. Side by side lie columns for the left and the right eye.

Later areas build on it: corners, shapes, faces, motion. What gets lost when they fail is in [[Consciousness::course.html#consc/15]].

Computers that recognise pictures, trained on millions of photos, develop edge detectors in their first layer **by themselves**. It seems to be a good solution.`, tool: {n: 'Try it: cell C and cell D', d: 'Find the angle. Then find the direction.', h: 'lab.html#nsci/rf/simple'}, q: {q: 'What is new in a complex cell compared with a simple one?', o: ['The exact place no longer matters', 'The angle of the bar no longer matters', 'It answers to small spots of light', 'It lies in the retina and not in V1'], a: 'The exact place no longer matters', w: 'Tolerance for place is a first step to recognising things anywhere.'}},
  {h: 'Repairing sight', v: {f: 'ms-vep', cap: 'Visual evoked potentials: the time from the eye to the cortex, normally about 100 ms.'}, p: `- **Testing the line**: the visual evoked potential shows a delay after optic neuritis, also when sight has returned.
- **Gene therapy**: in one rare blindness of children (gene **RPE65**) an injected gene restores part of night vision. Approved since 2017.
- **Retina chips**: in 2025 a small light-driven implant under the retina let many patients with advanced macular degeneration read letters again.
- **Light switches**: in 2021 a blind man got a light-sensitive protein from algae into his ganglion cells and could locate objects with special glasses. One person, but a proof.

All of them use the fact that the circuits **behind** the lost part still live. If the nerve itself is dead, as in late glaucoma, nothing of this works yet.`, q: {q: 'Why can a retina chip help in macular degeneration but not in end-stage glaucoma?', o: ['In glaucoma the ganglion cells are lost', 'In glaucoma the lens is too cloudy', 'In glaucoma the cortex has shrunk', 'In glaucoma the rods are too active'], a: 'In glaucoma the ganglion cells are lost', w: 'The chip replaces photoreceptors and needs a living nerve behind it.'}}],
 k: ['Rods for night, cones for detail and colour. One million fibres carry it all.', 'Light makes photoreceptors release less.', 'Colour is comparison. Red loss is an early sign of optic neuritis.', 'V1 cells want lines at an angle, and complex cells often a direction.'],
 x: [{q: 'Night blindness after bowel surgery. Which vitamin?', o: ['A', 'B12', 'C', 'K'], a: 'A', w: 'Retinal is made from it, and it is absorbed with fat.'},
  {q: 'You stare at a yellow square and then at a white wall. You see', o: ['blue', 'red', 'green', 'more yellow'], a: 'blue', w: 'The yellow side of the opponent cell is tired, so blue wins.'},
  {q: 'What made the first V1 cell of Hubel and Wiesel fire?', o: ['The moving edge of a slide', 'A bright spot in the centre', 'A picture of a mouse', 'Total darkness'], a: 'The moving edge of a slide', w: 'An accident, and prepared minds.'}],
 r: [['OpenStax 6.2: The retina', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/6-2-the-retina'], ['OpenStax 6.4: The thalamus and primary visual cortex', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/6-4-the-thalamus-and-primary-visual-cortex'], ['Hubel and Wiesel. Receptive fields, binocular interaction and functional architecture. J Physiol 1962', 'https://doi.org/10.1113/jphysiol.1962.sp006837'], ['Sahel et al. Partial recovery of visual function after optogenetic therapy. Nat Med 2021', 'https://doi.org/10.1038/s41591-021-01351-4'], ['Holz et al. Subretinal photovoltaic implant in geographic atrophy. N Engl J Med 2025', 'https://doi.org/10.1056/NEJMoa2501396']]},

{t: 'Hearing and speech sounds', m: 10, g: ['Explain how the cochlea splits sound', 'Say how we find a sound in space', 'Describe what makes speech special'],
 s: [
  {h: 'A piano rolled up', v: {f: 'nb-coch', cap: 'The cochlea unrolled: high tones at the entrance, low tones at the tip.'}, p: `Sound is a wave of pressure. The ear drum and three tiny bones carry it into the fluid of the **cochlea**. There the **basilar membrane** swings, and its stiffness changes along its length:

- **Entrance**: stiff, **high** tones (20,000 Hz).
- **Tip**: soft, **low** tones (20 Hz).

So each place stands for one tone. The ear splits a sound into its parts before any neuron has worked.

Loss of hearing begins at the **entrance**, where every sound passes. So **high** tones go first. The consonants s, f and t live there. An old person says: "I hear you, but I do not **understand** you."

! Shouting does not help him, since it raises the vowels. Speak slowly, show your face, switch off the television.`, q: {q: 'Why do consonants go first in the hearing loss of age?', o: ['They are high tones', 'They are the loudest tones', 'They are made by the lips', 'They come from the left'], a: 'They are high tones', w: 'The entrance of the cochlea is worn first.'}},
  {h: 'The fastest channel of the body', v: {f: 'nb-tip', cap: 'The hairs bend, a thread pulls the channel open, ions flow in.'}, p: `On each **hair cell** stand small hairs joined by threads, the **tip links**. The hairs bend, the thread pulls a channel open. No messenger in between: it takes some **millionths** of a second. Movements smaller than an atom are enough at the border of hearing.

- **Inner** hair cells, about 3,500: they send the sound to the brain.
- **Outer** hair cells, three rows: they **dance**. They shorten and lengthen with each wave and amplify it about a hundred times. Their echo can be recorded in the ear canal. This is the hearing test of **newborns**.

They do not grow back. Loud music, **gentamicin** and **cisplatin** kill them.

! Ringing in the ears after a few days of gentamicin: stop and test. Balance can be lost without any dizziness: ask whether the street jumps when he walks.`, q: {q: 'What does the newborn hearing screen with otoacoustic emissions test?', o: ['The outer hair cells', 'The auditory cortex', 'The ear drum only', 'The facial nerve'], a: 'The outer hair cells', w: 'It misses damage behind them, for example auditory neuropathy. The brainstem response tests further.'}},
  {h: 'Where is it?', v: {f: 'nb-locate', cap: 'Sound from one side arrives there first and louder.'}, p: `The cochlea has no map of space. The brain must **calculate** the place:

- **Time**: a sound from the left reaches the left ear at most about **0.7 ms** earlier. Cells in the brainstem compare the two. People notice differences of 10 millionths of a second.
- **Loudness**: the head throws a shadow, best for high tones.
- **Shape of the ear**: for up and down.

The paths cross early, several times. So a lesion **above** the cochlear nucleus on one side hardly makes anyone deaf on one side.

! Deaf in **one** ear: the cause is in the ear, in the nerve, or where the nerve enters the brainstem. Slow loss on one side, unclear speech on the telephone: MRI for a **vestibular schwannoma**. Sudden loss: an emergency, steroids early.`, q: {q: 'Deafness in one ear cannot come from a lesion of', o: ['one auditory cortex', 'the cochlear nerve', 'the inner ear', 'the cochlear nucleus'], a: 'one auditory cortex', w: 'Each cortex gets input from both ears.'}},
  {h: 'Speech', v: {f: 'nb-spec', cap: 'Above: the song of a sparrow. Below: a human sentence. Dark means loud, high tones are on top.'}, p: `Look at the lower picture. There are no gaps between the words. The gaps you hear are made by your brain.

- **Vowels**: bands of energy, lasting.
- **Consonants**: quick jumps of some hundredths of a second.

The difference between **b** and **p** is one thing: how soon the voice starts after the lips open. Move this time step by step, and people do not hear a smooth change. They hear b, b, b and then suddenly p. This is **categorical perception**.

Which borders you hear depends on your language. Babies of 6 months can tell most sounds of the world apart. By **12 months** they keep those of their own language. Arabic has sounds that others can hardly hear, and p and b are one family for many Arabic speakers.`, q: {q: 'Why do many adults confuse two sounds of a foreign language?', o: ['Their categories were set in the first year', 'Their cochlea lacks the needed hair cells', 'The sounds are too quiet to be heard at all', 'The right hemisphere blocks the new sounds'], a: 'Their categories were set in the first year', w: 'The ear hears the difference, the learned borders hide it. Training can improve it.'}},
  {h: 'Giving hearing back', v: {f: 'nb-aud', cap: 'The path from the ear to the cortex. The brainstem response follows its first stations.'}, p: `A **cochlear implant** jumps over dead hair cells. About 12 to 22 contacts lie along the cochlea and excite the nerve directly. It gives only a rough picture of the tones, and still most people can understand speech. The brain **learns** it, best before the age of three.

It needs a living nerve. In deafness by two lost nerves, as in NF2, only a brainstem implant is left.

Since 2024 **gene therapy** has given hearing to children born deaf because of the **otoferlin** gene. Here the hair cells live but cannot release.

**Tinnitus** is often the brain itself: it turns up the gain when input is missing. Like a phantom limb. In most people no dangerous cause is found.

! Tinnitus in time with the **pulse** is different. Listen over the skull and ask for vessel images: fistula, stenosis, raised pressure.`, q: {q: 'Which tinnitus needs pictures of the vessels?', o: ['One that beats with the pulse', 'One that comes in quiet rooms', 'One that is the same on both sides', 'One that began after loud music'], a: 'One that beats with the pulse', w: 'A dural fistula can announce itself in this way.'}}],
 k: ['High tones at the entrance, low at the tip. High tones go first with age.', 'Inner hair cells report, outer hair cells amplify. Neither grows back.', 'Deafness in one ear: ear, nerve or its entry, never the cortex alone.', 'Speech has no gaps and its borders are learned in the first year.'],
 x: [{q: 'Which drug can destroy hair cells?', o: ['Gentamicin', 'Penicillin', 'Paracetamol', 'Omeprazole'], a: 'Gentamicin', w: 'Aminoglycosides harm hearing and balance. Check levels and kidneys.'},
  {q: 'How does the brain find a low tone in space?', o: ['By the time between the ears', 'By the shadow of the head', 'By the colour of the sound', 'By turning the eyes first'], a: 'By the time between the ears', w: 'Low tones bend around the head, so the shadow is weak.'},
  {q: 'A girl of two is deaf from birth, the nerve is present. When should an implant be given?', o: ['As early as possible', 'At school age', 'After puberty', 'Only if she asks'], a: 'As early as possible', w: 'The critical period for language does not wait.'}],
 r: [['OpenStax 7.2: How does acoustic information enter the brain?', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/7-2-how-does-acoustic-information-enter-the-brain'], ['OpenStax 7.3: How does the brain process acoustic information?', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/7-3-how-does-the-brain-process-acoustic-information'], ['Lv et al. AAV1-hOTOF gene therapy for autosomal recessive deafness 9. Lancet 2024', 'https://doi.org/10.1016/S0140-6736(23)02874-X']]},

{t: 'Touch, pain, smell and taste', m: 11, g: ['Match receptors to what they feel', 'Explain why pain is not damage', 'Use smell in the clinic'],
 s: [
  {h: 'Doors that open by pressure and heat', v: {f: 'nb-som', cap: 'The path of touch and position: same side up to the medulla, then across.'}, p: `In 2021 the Nobel Prize went to two families of channels:

- **PIEZO2**: opens when the membrane is stretched. Touch and the **position** of the limbs. People born without it cannot walk in the dark. They still feel pain and heat.
- **TRPV1**: opens above about 43 °C, and by **capsaicin** from chilli. So chilli is "hot". **TRPM8** opens by cold and by menthol.

Fibres differ in speed:

| Fibre | Carries | Speed |
| **A-beta**, thick | Touch, position | 50 m/s |
| **A-delta**, thin | Sharp pain, cold | 15 m/s |
| **C**, no myelin | Burning pain, warmth, itch | 1 m/s |

Hit your toe: first the sting, a second later the burning. You have just felt two fibres. The tracts are in [[Anatomy::course.html#anat/17]].`, q: {q: 'Which fibre carries the second, burning pain?', o: ['C fibres', 'A-beta fibres', 'A-alpha fibres', 'Optic fibres'], a: 'C fibres', w: 'Without myelin, about one metre per second.'}},
  {h: 'Pain is made in the brain', v: {f: 'nb-nocic', cap: 'Injury: cells release substances, the nerve ending releases CGRP and substance P, and the area becomes red and sore.'}, p: `A **nociceptor** reports danger. **Pain** is what the brain makes of it. The two can separate: soldiers feel a wound only hours later, and a healed back can hurt for years.

**Sensitisation** explains much:
- **Outside**: prostaglandins lower the border of the nerve ending. Warm water burns on sunburnt skin. Ibuprofen and aspirin stop their making.
- **Inside**: the cord turns up the gain with NMDA receptors. Then even a light touch hurts. This is **allodynia**.

| | Damaged tissue | Damaged nerve |
| **Words** | Aching, throbbing | Burning, electric, numb |
| **Helps** | Ibuprofen, paracetamol | Amitriptyline, duloxetine, gabapentin |

! Shingles, diabetes, a cut nerve: if the word is **burning**, ibuprofen will disappoint.`, q: {q: 'A bed sheet hurts on the skin after shingles. This is', o: ['allodynia', 'anaesthesia', 'agnosia', 'analgesia'], a: 'allodynia', w: 'Pain from something that should not hurt: the gain is turned up.'}},
  {h: 'The brain can close the gate', v: {f: 'nb-pain', cap: 'From the midbrain down to the cord: cells that release noradrenaline, serotonin and endorphins on the pain path.'}, p: `**From below**: rub the place you hit. Touch fibres excite an inhibitory cell in the cord, and the gate for pain closes.

**From above**: the **periaqueductal grey** of the midbrain sends signals down that weaken pain in the cord. It uses noradrenaline, serotonin and the body's own **opioids**. Attention, fear and expectation act by this path. This is why duloxetine helps in pain without depression.

**Morphine** acts at all these places: less release from the nerve ending, and the next cell becomes more negative.

**Migraine** is pain with **CGRP** around the vessels of the meninges. Antibodies and tablets against CGRP have changed its treatment.

In **2025** the first blocker of the sodium channel **Nav1.8**, suzetrigine, was approved for acute pain. This channel is mostly in pain nerves, so it does not make people addicted.`, q: {q: 'Why does rubbing help after a knock?', o: ['Touch fibres inhibit the pain path in the cord', 'Rubbing removes the damaged cells at once', 'Warmth blocks the sodium channels of the nerve', 'The brain forgets the knock while you rub'], a: 'Touch fibres inhibit the pain path in the cord', w: 'The gate control idea of Melzack and Wall, 1965.'}},
  {h: 'Smell: the direct way', v: {f: 'nb-smell', cap: 'From the bulb straight to the cortex and the amygdala. The thalamus comes later.'}, p: `About **400 types** of receptor, each nose cell with **one** type. One smell excites a pattern of types, as letters make a word. With 400 letters there are countless words.

Smell is the only sense that reaches the cortex **without** the thalamus first. It goes straight to the **amygdala** and near the hippocampus. Perhaps this is why one smell can bring back a day of your childhood.

Nose cells are neurons that are **renewed** all life long. So smell can return after a virus. Training with four smells twice a day helps a little.

! Loss of smell after a **fall on the head**: torn fibres at the cribriform plate. Look for clear fluid from the nose. Slow loss at 60: ask about acting out dreams, constipation, slowness. It can come years before **Parkinson** disease.`, q: {q: 'What is special about the path of smell?', o: ['It reaches the cortex without the thalamus', 'It crosses to the other side three times', 'It runs through the spinal cord first', 'It uses only one type of receptor'], a: 'It reaches the cortex without the thalamus', w: 'All other senses stop in the thalamus first.'}},
  {h: 'Taste and itch', v: {f: 'nb-taste', cap: 'Taste runs by three nerves to the solitary nucleus, the thalamus and the insula.'}, p: `The tongue knows **five** tastes: sweet, sour, salty, bitter, umami. The old map of the tongue is **wrong**: every region can taste all five. The fine flavour of food is mostly **smell** from behind. Hold your nose and an apple is like an onion.

"I cannot taste anything" usually means "I cannot **smell**". Test both apart.

Nerves for taste: **VII** in front, **IX** behind, **X** in the throat. A facial palsy with lost taste in front of the tongue lies in the nerve itself and not in the brain.

**Itch** is a sense of its own, with its own fibres and a messenger in the cord. Scratching helps because pain holds it down. Opioids relieve pain and can **cause** itch.

! Itch in one small area on the back that never ends, with normal skin: think of the **nerve root** and not only of the skin.`, q: {q: 'A patient says that food has no taste since a cold. Salt and sugar are recognised on the tongue. What is lost?', o: ['Smell', 'Taste', 'Touch of the tongue', 'The facial nerve'], a: 'Smell', w: 'Flavour is mostly smell.'}}],
 k: ['PIEZO2 for touch and position, TRP channels for heat, cold and chilli.', 'Pain is the judgement of the brain. Sensitisation turns up the gain.', 'The gate can be closed from below by touch and from above by the midbrain.', 'Smell goes straight to the cortex. Its slow loss can come before Parkinson disease.'],
 x: [{q: 'Which medicine fits burning feet in diabetes best?', o: ['Duloxetine', 'Ibuprofen', 'Paracetamol', 'Penicillin'], a: 'Duloxetine', w: 'Nerve pain needs drugs that act on the gain in the cord and brain.'},
  {q: 'What is missing in people without PIEZO2?', o: ['The sense of position', 'The sense of smell', 'Pain from heat', 'Hearing'], a: 'The sense of position', w: 'With closed eyes they do not know where their limbs are.'},
  {q: 'A migraine antibody acts against', o: ['CGRP', 'dopamine', 'GABA', 'histamine'], a: 'CGRP', w: 'Or against its receptor. Both lower the number of attacks.'}],
 r: [['OpenStax 9.3: Pain and itch', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/9-3-pain-and-itch'], ['OpenStax 8.3: The olfactory system', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/8-3-the-olfactory-system'], ['Chesler et al. The role of PIEZO2 in human mechanosensation. N Engl J Med 2016', 'https://doi.org/10.1056/NEJMoa1602812'], ['Nobel Prize in Physiology or Medicine 2021', 'https://www.nobelprize.org/prizes/medicine/2021/summary/']]}
]});
window.COURSES.nsci.units.push({n: 'Moving', d: 'From the wish to the muscle, with two helpers that never touch the muscle themselves.', l: [
{t: 'From plan to movement', m: 10, g: ['Order the areas from goal to muscle', 'Say what the cord can do alone', 'Explain how the brain predicts its own movement'],
 s: [
  {h: 'From why to how', v: {f: 'nb-m1', cap: 'The primary motor cortex is only the last step in the cortex.'}, p: `| Step | Area | Question |
| 1 | Prefrontal, anterior cingulate | **Why?** Is it worth it? |
| 2 | Parietal | **Where** is the cup, where is my hand? |
| 3 | Premotor, supplementary motor area | **Which** order of movements? |
| 4 | Primary motor cortex | **Go**: force and direction |
| 5 | Cord | Muscles, one by one |

Each step fails in its own way:
- Step 1: the patient **sits** and does nothing, though he could. Abulia.
- Step 3: strong hand, but he cannot show how to use a comb. **Apraxia**.
- Step 4: weak.

! Ask "**Show me how you brush your teeth**" before you call someone confused or weak. Apraxia is missed because nobody asks.`, q: {q: 'A man has full strength but cannot show how to wave goodbye. He understands the order. What is it?', o: ['Apraxia', 'Paresis', 'Ataxia', 'Aphasia'], a: 'Apraxia', w: 'The plan of the movement is lost, mostly after left parietal or premotor damage.'}},
  {h: 'Not muscles, movements', v: {f: 'nb-cst', cap: 'The way from the motor cortex to the cord. Trunk and limbs take different routes.'}, p: `The little man on the motor cortex in the books looks tidy. Real maps are not. One spot moves **several** muscles together, and one muscle has **many** spots. The cortex speaks in **movements**.

In 2023 a study with precise MRI found that between the areas for foot, hand and mouth lie **three other** areas. They are linked with planning and with control of the body: posture, arousal, breathing. So mind and movement meet right in the motor strip.

The **finger** is special. Man and apes have direct fibres from the cortex to the motor neurons of the hand. So fine finger movement is the **first** to go in a small lesion and the last to return.

! Test **finger tapping**, and a **drift** of the outstretched arm with closed eyes. They show weakness that your strong push against the arm will miss.`, q: {q: 'Which test finds a mild lesion of the pyramidal tract best?', o: ['Fast finger tapping', 'Lifting a heavy bag', 'Bending both knees', 'Coughing strongly'], a: 'Fast finger tapping', w: 'Single fast finger movements depend most on the direct fibres.'}},
  {h: 'What the cord can do alone', v: {f: 'nb-sensor', cap: 'The muscle spindle feels length, the Golgi organ feels force.'}, p: `The cord is not a cable. It has:

- **Reflexes**: stretch, withdrawal.
- **Sensors**: the **spindle** feels length, the **Golgi organ** feels force. Gamma cells keep the spindle tight.
- **Rhythm makers**: cells that alternate left and right, flexor and extensor. A cat with a cut cord walks on a moving band. In man the signs are weaker, but they exist.

The brain mostly **calls up** these programs and adjusts them.

With electrodes over the cord that raise its excitability, some people paralysed for years can step again with training. Since 2018 this has been shown in small groups. It works best where some fibres were left.

After a fresh cord injury everything is limp for days to weeks: **spinal shock**. Then reflexes return, too strong: **spasticity**.`, q: {q: 'Why is the leg limp just after a cord injury and stiff months later?', o: ['The reflexes return without control from above', 'The muscle turns slowly into scar and bone', 'The nerve to the leg grows back twice as thick', 'The brain sends too many new signals down'], a: 'The reflexes return without control from above', w: 'First shock, then too much answer.'}},
  {h: 'Small cells first', v: {f: 'nb-force2', cap: 'More force: faster firing, more and larger motor units, more helping muscles.'}, p: `One motor neuron and its muscle fibres are a **motor unit**. In the eye about 10 fibres, in the thigh more than a thousand.

More force comes in two ways:
1. Units fire **faster**.
2. **More** units join, always in the same order: **small ones first**, large ones last. This is the **size principle**. Small cells need less input to fire. So you can hold an egg, and you tire late.

If motor neurons die, others take over the orphan fibres. The unit becomes **huge**. In the EMG you see large, few potentials. This hides the loss: when weakness appears, a **large part** of the cells is already gone.

! Twitching, thin **and** brisk in the same arm: lower and upper motor neuron together. Think of **ALS** and refer fast. But first exclude a cord compressed in the neck.`, q: {q: 'Large, long potentials in the EMG mean that', o: ['nerves have taken over orphan fibres', 'the muscle fibres are inflamed', 'the patient does not cooperate', 'the neuromuscular junction is blocked'], a: 'nerves have taken over orphan fibres', w: 'A chronic loss of motor neurons or axons. In muscle disease the potentials are small.'}},
  {h: 'The brain predicts itself', v: {path: 'cst', cap: 'The same time as the order goes down, a copy goes to other parts of the brain.'}, p: `You cannot tickle yourself. Why? With each order the brain sends a **copy** to its sensory areas: "this will be me". The expected feeling is subtracted.

This **efference copy** also:
- keeps the world still when **your eyes** jump. Push your eye gently with a finger from the side: no copy, and the world moves.
- corrects a reach before the slow report from the arm is back. That takes a tenth of a second, too long for a tennis ball.

When it fails: people with schizophrenia who feel **controlled from outside** can tickle themselves more than others can. In functional movement disorder the patient moves and does **not** feel that he does it.`, q: {q: 'Why does the world seem to jump when you push your eye with a finger?', o: ['No copy of an eye order was sent', 'The retina is pressed and goes blind', 'The eye muscles become weaker', 'The lens loses its round form'], a: 'No copy of an eye order was sent', w: 'With a normal eye movement the brain expects the shift and hides it.'}}],
 k: ['Why, where, which order, go: each step has its own failure. Ask for apraxia.', 'The cortex knows movements, not muscles. Fingers go first and return last.', 'The cord has its own reflexes and rhythms. Small motor units are used first.', 'A copy of each order tells the brain what it will feel.'],
 x: [{q: 'In which order do motor units join?', o: ['Small first, large last', 'Large first, small last', 'All at the same moment', 'In random order'], a: 'Small first, large last', w: 'Small cells reach their border with less input.'},
  {q: 'A woman sits in her chair all day, moves normally when pushed, and has no sad mood. Where is the trouble?', o: ['Medial frontal lobe', 'Primary motor cortex', 'Cerebellum', 'Cervical cord'], a: 'Medial frontal lobe', w: 'The drive is missing and not the strength: abulia.'},
  {q: 'Which sensor reports the length of a muscle?', o: ['The spindle', 'The Golgi organ', 'The Pacini body', 'The free ending'], a: 'The spindle', w: 'It is the start of the stretch reflex.'}],
 r: [['OpenStax 10.3: Responsibilities of upper motor systems', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/10-introduction'], ['Gordon et al. A somato-cognitive action network alternates with effector regions in motor cortex. Nature 2023', 'https://doi.org/10.1038/s41586-023-05964-2'], ['Wagner et al. Targeted neurotechnology restores walking in humans with spinal cord injury. Nature 2018', 'https://doi.org/10.1038/s41586-018-0649-2'], ['Blakemore et al. Central cancellation of self-produced tickle sensation. Nat Neurosci 1998', 'https://doi.org/10.1038/2870']]},

{t: 'Basal ganglia: choosing an action', m: 10, g: ['Explain double inhibition', 'Use the direct and indirect path', 'Say what the simple model misses'],
 s: [
  {h: 'The problem of choice', v: {g: 'deep', cap: 'Putamen, caudate, pallidum and thalamus in the depth of the brain.'}, p: `You could do a hundred things now. Your muscles can do **one**. Something must choose, and hold all others back.

The **basal ganglia** hold everything back **all the time**. Their exit, the inner pallidum, fires at 60 to 80 spikes per second and presses on the thalamus like a hand on a spring. To allow a movement, the hand is **lifted** at one place.

This is **double inhibition**: the brake is braked. Nothing is pushed, something is let go.

The same loops run four times side by side: for **movement**, for the **eyes**, for **thinking**, for **feeling**. So a disease of these nuclei is never only a disease of movement. The anatomy is in [[lecture 8 of Anatomy::course.html#anat/8]].`, q: {q: 'How do the basal ganglia start a movement?', o: ['They release the brake on the thalamus', 'They send spikes to the muscle directly', 'They excite the motor neurons in the cord', 'They block the whole motor cortex first'], a: 'They release the brake on the thalamus', w: 'They have no direct way to the cord.'}},
  {h: 'Three paths', v: {f: 'nb-bg', cap: 'The direct path: cortex, striatum, inner pallidum, thalamus. Inhibition of inhibition lets a movement go.'}, p: `| Path | Does | Dopamine |
| **Direct** | Lifts the hand: **go** | D1, strengthens it |
| **Indirect** | Presses harder: **not this** | D2, weakens it |
| **Hyperdirect** | Quick **stop** for all, by the subthalamic nucleus | |

So dopamine helps "go" twice: it strengthens the direct and weakens the indirect path.

- **Too little dopamine**: the hand presses too hard. Slow, small movements. **Parkinson**.
- **Indirect path dies first**: too much is let go. **Chorea** in Huntington disease.
- **Subthalamic nucleus damaged** (small stroke): the stop is gone. Wild throwing of one side, **hemiballism**.

! Sudden throwing movements in a diabetic: first the **sugar**. Very high glucose can do the same.`, q: {q: 'What is lost in a stroke of the subthalamic nucleus?', o: ['The stop signal', 'The go signal', 'The strength', 'The feeling'], a: 'The stop signal', w: 'The result is hemiballism on the other side. It often fades within weeks.'}},
  {h: 'Learning what pays', v: {f: 'mv-dat-et', cap: 'A scan of the dopamine transporter in the striatum. The commas are the endings of the cells from the nigra.'}, p: `Dopamine does more than open a gate now. It **teaches**. After an action that went better than expected, a burst of dopamine strengthens the connections that had just been active. Next time the same choice comes more easily.

So practice turns into **habit**. First the front part of the striatum works with the prefrontal cortex: thinking. Later the back part takes over: you drive home and remember nothing of the way.

In Parkinson disease the **back** of the putamen is hit first. So automatic things go first: arm swing, blinking, writing size, facial expression. The patient has to **think** about walking.

! Use it: lines on the floor, a rhythm, counting aloud. They lead the movement over **other** paths, and a frozen patient can step again.`, q: {q: 'Why does a line on the floor help a patient with freezing?', o: ['It uses a path outside the basal ganglia', 'It raises the dopamine in the nigra', 'It makes the shoes stick less to the floor', 'It gives the leg muscles more strength'], a: 'It uses a path outside the basal ganglia', w: 'An outer signal guided by vision and the cerebellum replaces the inner one.'}},
  {h: 'What the simple model misses', v: {f: 'nb-pdstate', cap: 'The box model: normal above, Parkinson disease below.'}, p: `The box model is useful and **too simple**. Three facts it cannot explain:

1. Direct **and** indirect cells are active **together** when a movement starts. One says "this", the other "not those".
2. If you **destroy** the inner pallidum, Parkinson patients get better. By the model they should then have wild movements. They do not.
3. **Deep brain stimulation** fires into the nucleus at 130 per second and helps like a lesion.

The newer view: **rhythm** matters. Without dopamine the circuit falls into a strong **beta** rhythm (13 to 30 per second), like an orchestra that plays one tone. No information passes. Levodopa and stimulation both break it. In 2025 the first stimulators that listen to this rhythm and adapt themselves were approved.`, q: {q: 'What do levodopa and deep brain stimulation have in common?', o: ['Both weaken the strong beta rhythm', 'Both grow new cells in the nigra', 'Both block all dopamine receptors', 'Both stop the course of the disease'], a: 'Both weaken the strong beta rhythm', w: 'They treat the symptoms. The loss of cells goes on.'}},
  {h: 'Not only movement', v: {f: 'nb-pdpath', cap: 'In Parkinson disease several dopamine paths suffer: movement, thinking, feeling.'}, p: `The same gate for thoughts and wishes:

- **Obsessive thoughts**: a loop that does not let go. **Tourette**: small pieces of movement or sound slip through.
- **Parkinson**: slow thinking, little drive, low mood, often years before the tremor.
- **Dopamine agonists** (pramipexole, ropinirole): in about one in six patients they bring **gambling, buying, eating or sex** without control.

! Tell it **before** you prescribe an agonist, and tell the partner too. Ask at each visit. Patients are ashamed and do not say it by themselves. It gets better when the dose goes down, but do not stop suddenly.`, q: {q: 'A man with Parkinson disease has lost his savings in online games. What do you check first?', o: ['His dopamine agonist', 'His blood sugar level', 'His visual field', 'His thyroid hormone'], a: 'His dopamine agonist', w: 'Impulse control disorder by drugs. Reduce slowly and protect his money.'}}],
 k: ['The exit of the basal ganglia is a constant brake. To move is to lift it at one place.', 'Direct: go. Indirect: not this. Hyperdirect: stop all.', 'Dopamine teaches what paid, and turns practice into habit.', 'The box model is a start; rhythm explains more. Ask about gambling with agonists.'],
 x: [{q: 'Which receptor belongs to the indirect path?', o: ['D2', 'D1', 'NMDA', 'GABA-B'], a: 'D2', w: 'Dopamine weakens this path through it.'},
  {q: 'Which movements go first in Parkinson disease?', o: ['The automatic ones', 'The new ones', 'The strongest ones', 'Those of the eyes only'], a: 'The automatic ones', w: 'Arm swing, blinking, size of writing.'},
  {q: 'Why does a lesion of the inner pallidum not cause wild movements?', o: ['The simple model is incomplete', 'The lesion is always too small', 'The patient is paralysed by it', 'The thalamus is removed as well'], a: 'The simple model is incomplete', w: 'Removing a faulty pattern may be better than keeping it.'}],
 r: [['OpenStax chapter 10: Motor control', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/10-introduction'], ['Cui et al. Concurrent activation of striatal direct and indirect pathways during action initiation. Nature 2013', 'https://doi.org/10.1038/nature11846'], ['Weintraub et al. Impulse control disorders in Parkinson disease. Arch Neurol 2010', 'https://doi.org/10.1001/archneurol.2010.65']]},

{t: 'The cerebellum: learning from errors', m: 9, g: ['Draw the circuit in five words', 'Explain learning by error', 'Name what the cerebellum does beyond movement'],
 s: [
  {h: 'Most cells, one pattern', v: {f: 'os-cblreg', cap: 'The cerebellum is small, and it holds about four fifths of all neurons.'}, p: `About **69 of 86 billion** neurons lie here. Nearly all are tiny **granule cells**. The whole cerebellum repeats **one** circuit, millions of times:

1. **Mossy fibres** bring news: what the cortex plans, what the limbs do.
2. **Granule cells** spread it into countless patterns.
3. One **Purkinje cell** listens to about **150,000** of their fibres. It is the only exit, and it **inhibits**.
4. One single **climbing fibre** winds around it. When it fires, it says: **error**.

So: much context, one answer, one teacher. Such a plan is made for **learning**.

Effect of one side on the **same** side of the body. The anatomy is in [[lecture 10 of Anatomy::course.html#anat/10]].`, q: {q: 'What is the exit of the cerebellar cortex?', o: ['The Purkinje cell', 'The granule cell', 'The climbing fibre', 'The mossy fibre'], a: 'The Purkinje cell', w: 'It holds the deep nuclei back, and they send the result on.'}},
  {h: 'The teacher', v: {f: 'nb-vor', cap: 'The balance organs, the nuclei of the brainstem and the eyes: a reflex that must be tuned all life long.'}, p: `In 1969 to 1971 David Marr and James Albus proposed: the climbing fibre reports an error, and the connections that were just active become **weaker**. So the faulty answer fades. In animals this weakening was found: **long-term depression**.

You see it in daily life:
- **New glasses**: for a day the world swims when you turn your head. Then the reflex between ear and eye has been re-tuned.
- **Throwing** with glasses that shift the view: you miss to one side, correct within 20 throws, and miss to the **other** side when they come off.

This after-effect proves that the **movement** was changed and not just the plan.`, tool: {n: 'Try it: learn a movement', d: 'The cursor is turned. Watch your own error fall, and then the surprise.', h: 'lab.html#nsci/adapt'}, q: {q: 'What shows that the cerebellum and not only thinking has learned?', o: ['The after-effect on the other side', 'A faster heart during the task', 'A better result with closed eyes', 'The wish to repeat the task'], a: 'The after-effect on the other side', w: 'You know that the glasses are off, and still you miss.'}},
  {h: 'Predicting and timing', v: {f: 'mv-sca', cap: 'A small cerebellum in a hereditary ataxia (spinocerebellar ataxia).'}, p: `The report from a limb takes about a tenth of a second. Too late for a fast movement. So the cerebellum holds a **model** of the body and **predicts** what the order will do. It corrects **before** the error appears.

Without it the patient must correct **after** each error, again and again. This is what you see:
- finger-nose: zigzag, worst near the target (**intention tremor**),
- too far or too short (**dysmetria**),
- no smooth rhythm (**dysdiadochokinesia**),
- speech cut into pieces.

Strength is normal. Nothing moves that should not. Only the **timing** is lost.

Alcohol hits the cerebellum quickly: a drunk walks like a cerebellar patient.`, q: {q: 'Why is the tremor worst near the target?', o: ['Late corrections pile up at the end', 'The muscle becomes tired at the end', 'The eyes close shortly before the end', 'Dopamine falls during the movement'], a: 'Late corrections pile up at the end', w: 'Each correction comes too late and is too large, so the finger swings.'}},
  {h: 'More than movement', v: {lab: 'consc/maps/nets', s: 12, v: 1, cap: 'Side view. Most of the cerebellum is linked with thinking networks of the cortex, not with the motor strip.'}, p: `In man only a small part of the cerebellum is linked with the motor cortex. The larger part has loops with the **prefrontal and parietal** areas.

Damage at the back can cause the **cerebellar cognitive affective syndrome**: trouble with planning, words, space, and blunt or childish behaviour. The idea: the cerebellum smooths **thought** as it smooths movement.

Children after surgery in the posterior fossa may stop speaking for weeks: **cerebellar mutism**. Tell the parents **before** the operation. Most get speech back.

And still: people with almost no cerebellum walk, speak and are conscious. They do everything worse, and nothing is missing fully. It is a helper, and a very good one.`, q: {q: 'A child does not speak for two weeks after removal of a tumour in the fourth ventricle. Most likely?', o: ['Cerebellar mutism', 'Loss of hearing', 'Broca aphasia', 'Refusal to eat'], a: 'Cerebellar mutism', w: 'It starts one to two days after surgery in a good part of children with medulloblastoma.'}},
  {h: 'In the clinic', v: {f: 'vt-cbl-swell', cap: 'Swelling of a cerebellar stroke. In the narrow posterior fossa there is no room.'}, p: `How fast did it come?

| Time | Think of |
| **Minutes** | Stroke, bleeding, alcohol, drugs |
| **Days** | After a virus (child), MS, abscess, Wernicke |
| **Weeks** | Antibodies with a **cancer**, CJD |
| **Years** | Hereditary, alcohol, MSA |

**Three that you must not miss:**
- **Large cerebellar stroke**: awake today, in coma tomorrow by swelling. Watch him and call the neurosurgeon early.
- **Wernicke**: ataxia, eye signs, confusion. Thiamine into the vein, **now**.
- **New ataxia in weeks** at 60: look for a tumour of lung, breast or ovary.

And check **phenytoin**, lithium and carbamazepine levels.`, q: {q: 'A man with a large cerebellar infarct is awake and chats. What is the plan?', o: ['Close watch for swelling in the next days', 'Home today, clinic visit in one month', 'Strict rest in a dark room without visits', 'High doses of steroids for a whole week'], a: 'Close watch for swelling in the next days', w: 'The peak is on day two to four. Pressure on the brainstem can come within hours. Steroids do not help.'}}],
 k: ['Much context, one Purkinje cell, one error signal: a learning machine.', 'The after-effect shows that the movement itself has changed.', 'It predicts. Without it each correction comes too late: ataxia without weakness.', 'Large cerebellar stroke: watch for swelling. Wernicke: thiamine now.'],
 x: [{q: 'Which fibre carries the error signal?', o: ['The climbing fibre', 'The mossy fibre', 'The parallel fibre', 'The optic fibre'], a: 'The climbing fibre', w: 'It comes from the inferior olive.'},
  {q: 'A lesion of the right cerebellar hemisphere causes ataxia of', o: ['the right limbs', 'the left limbs', 'both arms only', 'the face only'], a: 'the right limbs', w: 'The path crosses twice.'},
  {q: 'Confused, double vision, unsteady, drinks a lot. First action?', o: ['Thiamine into the vein', 'Glucose into the vein', 'CT with contrast', 'Haloperidol'], a: 'Thiamine into the vein', w: 'Glucose before thiamine can make Wernicke worse.'}],
 r: [['Herculano-Houzel. The human brain in numbers. Front Hum Neurosci 2009', 'https://doi.org/10.3389/neuro.09.031.2009'], ['Martin et al. Throwing while looking through prisms. Brain 1996', 'https://doi.org/10.1093/brain/119.4.1183'], ['Schmahmann and Sherman. The cerebellar cognitive affective syndrome. Brain 1998', 'https://doi.org/10.1093/brain/121.4.561']]}
]});
window.COURSES.nsci.units.push({n: 'Learning, feeling, thinking', d: 'How a brain changes itself, what drives it, and how it says no.', l: [
{t: 'How synapses learn: LTP and LTD', m: 10, g: ['Explain LTP in four steps', 'Separate early from late change', 'Say how good the proof is that this is memory'],
 s: [
  {h: 'The snail that remembered', v: {f: 'nb-sens', cap: 'Aplysia, a sea snail: a shock makes the connection for the gill reflex stronger.'}, p: `Eric Kandel looked for memory in an animal with 20,000 large neurons, the sea snail **Aplysia**. Touch it, and it pulls in its gill.

- Touch it again and again: it answers less. **Habituation**. Less transmitter is released.
- Give it a shock: it answers more. **Sensitisation**. Serotonin raises the release.
- **One** shock: minutes. **Many**, with pauses: weeks, and now new proteins and **new synapses** appear.

So memory is not a substance and not a place. It is a **change of connections**. And two rules hold up to man: pauses are better than cramming, and lasting memory needs **new protein**.

! For your own exam: four times 20 minutes on four days beats 80 minutes at once, by far.`, q: {q: 'What makes the difference between a memory of minutes and one of weeks?', o: ['New proteins and new synapses', 'A larger amount of sodium', 'A louder and longer stimulus', 'A greater number of neurons'], a: 'New proteins and new synapses', w: 'Block protein synthesis and the short memory stays while the long one fails.'}},
  {h: 'LTP in four steps', v: {f: 'nb-ltp', cap: 'Strong activity removes magnesium, calcium enters, more AMPA receptors come to the membrane.'}, p: `In 1973 Bliss and Lømo gave a short burst to the hippocampus of a rabbit. Afterwards the same weak stimulus gave a **larger** answer, for hours. **Long-term potentiation**.

1. Glutamate is released **and** the cell is strongly lifted. The **NMDA** receptor opens.
2. **Calcium** rushes into the spine.
3. An enzyme, **CaMKII**, switches itself on and stays on.
4. More **AMPA** receptors move into the synapse. It is louder now. The spine grows.

Little calcium, slowly: the reverse. AMPA receptors are taken out. **LTD**.

Three features make it a good candidate for memory: only the **active** synapses change, weak ones can join if they fire **together** with strong ones, and it **lasts**.`, q: {q: 'Which ion starts LTP inside the spine?', o: ['Calcium', 'Sodium', 'Chloride', 'Magnesium'], a: 'Calcium', w: 'Much and fast gives LTP, little and slow gives LTD.'}},
  {h: 'Who was first?', v: {f: 'nb-ltpltd', cap: 'The same synapse can become stronger or weaker.'}, p: `"Cells that fire together wire together" is not exact. **Order** counts:

- Sender fires **just before** the receiver (within some 20 ms): stronger. It may have been the cause.
- Sender fires **just after**: weaker. It cannot have been the cause.

This is **spike-timing-dependent plasticity**. A synapse learns cause and effect.

But if strong synapses always become stronger, all would end at maximum, or in a seizure. So a slow **counterweight** exists: if a cell fires too much for a day, it turns **all** its synapses down together, and keeps their differences. One idea says that deep **sleep** does this each night.`, q: {q: 'The sender fires 10 ms after the receiver, many times. The synapse becomes', o: ['weaker', 'stronger', 'electrical', 'inhibitory'], a: 'weaker', w: 'It came too late to be the cause.'}},
  {h: 'Is LTP memory?', v: {f: 'nb-fear', cap: 'A mouse learns that a tone or a place announces a shock. It freezes when it remembers.'}, p: `The chain of proof, mostly in mice:

- **Block** NMDA receptors: no LTP, and the animal does not learn a new place.
- **Look**: after learning, synapses of the cells involved are stronger.
- **Erase and restore**: in 2014 a fear memory was weakened by LTD with light, and brought back by LTP.
- **Implant**: in 2013 cells that were active in box A were marked. In box B they were switched on with light during a shock. Later the mouse feared **box A**, where nothing had ever happened. A false memory, made by hand.

So changes of synapses are **needed**, and switching on the right group of cells is **enough** to recall. Such a group is called an **engram**.

Open: how a pattern lasts for 50 years, when each protein lives for days.`, q: {q: 'What is an engram?', o: ['The group of cells that carries a memory', 'The curve of a brain wave on paper', 'The first word that a child can say', 'A drug that improves memory'], a: 'The group of cells that carries a memory', w: 'Switching these cells on can bring the memory back.'}},
  {h: 'In the clinic', v: {f: 'in-limbic', cap: 'Inflammation of both hippocampi, limbic encephalitis. New memories fail within weeks.'}, p: `- **Anti-NMDA encephalitis**: the receptor of learning is taken away. Memory of the illness is often empty.
- **Ketamine and alcohol** block NMDA. Hence the "blackout": he talked, and nothing was stored.
- **Benzodiazepines**: poor storage. Good before an operation, bad before an exam.
- **Seizures** fill the circuits with false LTP. One reason for bad memory in temporal lobe epilepsy.

| Time course of memory loss | Think of |
| Hours, then well | Transient global amnesia |
| Hours, often on waking, repeated | Epilepsy |
| Weeks | Encephalitis, Wernicke, CJD |
| Years | Alzheimer |

! New memory loss over **weeks** at any age is not "stress". MRI, EEG, lumbar puncture, antibodies, thiamine.`}],
 k: ['Memory is a change of connections. Pauses and new protein make it last.', 'LTP: NMDA, calcium, CaMKII, more AMPA. LTD is the reverse.', 'Order matters: before strengthens, after weakens.', 'Memories were erased, restored and implanted in mice.'],
 x: [{q: 'Why does a student forget what he did after eight drinks although he was talking?', o: ['Alcohol blocks storing at NMDA receptors', 'Alcohol destroys the hippocampus at once', 'Alcohol makes him unconscious for hours', 'Alcohol raises the release of glutamate'], a: 'Alcohol blocks storing at NMDA receptors', w: 'Working memory and speech went on, the long-term store did not.'},
  {q: 'Which change is typical of LTP at the surface of the spine?', o: ['More AMPA receptors', 'Fewer sodium pumps', 'More GABA receptors', 'Thicker myelin'], a: 'More AMPA receptors', w: 'The same glutamate now gives a larger answer.'},
  {q: 'A man of 40 forgets new things since three weeks and has short seizures of one arm and face many times a day. Which antibody?', o: ['LGI1', 'Aquaporin-4', 'Acetylcholine receptor', 'GM1'], a: 'LGI1', w: 'Faciobrachial dystonic seizures. Early immunotherapy protects memory. Sodium is often low.'}],
 r: [['OpenStax 18.4: Synaptic mechanisms of long-term memory', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/18-4-synaptic-mechanisms-of-long-term-memory'], ['Bliss and Lømo. Long-lasting potentiation of synaptic transmission. J Physiol 1973', 'https://doi.org/10.1113/jphysiol.1973.sp010273'], ['Nabavi et al. Engineering a memory with LTD and LTP. Nature 2014', 'https://doi.org/10.1038/nature13294'], ['Ramirez et al. Creating a false memory in the hippocampus. Science 2013', 'https://doi.org/10.1126/science.1239073']]},

{t: 'Memory systems, place cells and maps', m: 10, g: ['Draw the loop of the hippocampus', 'Explain place cells and replay', 'Match a memory to its system'],
 s: [
  {h: 'Many systems, not one', v: {f: 'nb-memt', cap: 'Explicit memory can be told. Implicit memory shows itself in what you do.'}, p: `| Memory | Main place | Test at the bedside |
| **Events** | Hippocampus | What did you eat yesterday? |
| **Facts** | Temporal cortex | What is a compass for? |
| **Skills, habits** | Striatum, cerebellum | Tie a shoe |
| **Fear** | Amygdala | |
| **In mind now** | Frontal, parietal | Numbers backwards |

They fail **one by one**. Early Alzheimer: events. Semantic dementia: facts; he asks "what is a **fork**?" and remembers last weekend well. Parkinson: habits.

The story of H.M., who lost only the first kind, is in [[Consciousness::course.html#consc/17]].

! Ask for three words after five minutes. Then **help** with a hint ("it was a fruit"). If the hint works, storing is fine and searching is weak: think of depression, drugs, small vessels. If not, think of the hippocampus.`, q: {q: 'He forgets three words, and a hint does not help. Where is the trouble?', o: ['Storing, the hippocampus', 'Searching, the frontal lobe', 'Hearing, the temporal lobe', 'Speaking, the Broca area'], a: 'Storing, the hippocampus', w: 'What was never stored cannot be found by a hint.'}},
  {h: 'The loop', v: {f: 'nb-tri', cap: 'A slice of the hippocampus: entorhinal cortex, dentate gyrus, CA3, CA1.'}, p: `News from the whole cortex meets in the **entorhinal cortex** and runs around one loop:

1. **Dentate gyrus**: many cells, few active. It makes similar things **different**: today's parking place and yesterday's.
2. **CA3**: its cells are linked with each other. From a **part** they complete the **whole**: one smell, and the kitchen of your grandmother is there.
3. **CA1**: compares with what is really outside, and sends the result back to the cortex.

The hippocampus does not keep the film. It keeps the **index**: which parts of the cortex belonged together. Over months to years the cortex learns to do without it, at least for facts.

Tau tangles start right here, in the **entorhinal** cortex. So Alzheimer disease begins with events and with the way home.`, q: {q: 'Which part completes a memory from a small piece?', o: ['CA3', 'The dentate gyrus', 'The thalamus', 'The cerebellum'], a: 'CA3', w: 'Its cells excite each other, so a part of the group can wake the rest.'}},
  {h: 'A cell for each place', v: {f: 'nb-place', cap: 'Three real cells of a rat on a straight track. Grey: its path to and fro. Dots: spikes, green on the way right, blue on the way left.'}, p: `In 1971 John O'Keefe found cells in the hippocampus of the rat that fire only when the animal is at **one place**. Look at cell A: always the same part of the track, for 16 minutes, and only in one direction. This is real data.

In 2005 May-Britt and Edvard Moser found **grid cells** next door. They fire at many places, in a pattern of triangles, like lines on map paper. Nobel Prize 2014.

Together they make a **map** that works in the dark. In man such cells were found with electrodes in epilepsy patients. And the map is not only for streets: the same system orders **time**, and perhaps ideas and people.

London taxi drivers, who learn 25,000 streets, have a larger **back** of the hippocampus.`, tool: {n: 'Try it: place cells', d: 'Six real cells. Then let a computer guess the place from spikes.', h: 'lab.html#nsci/place/c1'}, q: {q: 'What is the difference between a place cell and a grid cell?', o: ['One place against many regular places', 'One in the eye against one in the ear', 'One for the day and one for the night', 'One fires and the other never fires'], a: 'One place against many regular places', w: 'Grid cells lie in the entorhinal cortex.'}},
  {h: 'Replay', v: {eeg: 's3', t: 0, win: 10, cap: 'Human deep sleep. In the slow waves of the cortex the hippocampus sends its short ripples.'}, p: `After a run the rat rests. Now the same cells fire in the **same order**, but 10 to 20 times faster, within **sharp-wave ripples** of a tenth of a second. The day is played again. Sometimes backwards, sometimes even a way **not yet** taken: planning.

- Disturb the ripples with a small shock: the rat learns worse.
- In man ripples occur in sleep and also in rest, and more of them go with better recall.

So a **break** is part of learning. Ten minutes of quiet rest after a lesson helped people remember stories better, also a week later. A telephone is not quiet rest.

And **sleep** after learning is not lost time.`, tool: {n: 'Try it: read its mind', d: 'Where is the rat? Only the spikes tell.', h: 'lab.html#nsci/place/read'}, q: {q: 'When does replay happen most?', o: ['In rest and deep sleep', 'In fast running', 'During eating only', 'During a seizure'], a: 'In rest and deep sleep', w: 'While running, the cells follow the real place.'}},
  {h: 'Learning without knowing', v: {f: 'nb-class', cap: 'Classical conditioning: a bell that meant nothing becomes a sign for food.'}, p: `- **Classical**: a signal announces something. The bell means food. In patients: nausea when **entering** the chemotherapy ward, before any drug.
- **Operant**: an action has a result. What pays is repeated. Pain behaviour that brings attention grows too.

**Forgetting a fear** is not deleting. It is new learning of "here it is safe", held by the prefrontal cortex over the amygdala. It holds best in the place where it was learned. So a fear can **return** in another place or under stress. Good therapy therefore practises in **many** places.

! Use it in the ward: if opioids are given only "when it hurts badly", pain behaviour is rewarded. In strong lasting pain give them **by the clock**.`, q: {q: 'Why can a treated spider phobia come back on holiday?', o: ['The old fear was covered, not deleted', 'The treatment has damaged the amygdala', 'The spiders abroad are always larger', 'Memory works only in the own home'], a: 'The old fear was covered, not deleted', w: 'Safety was learned in one context. Practise in several.'}}],
 k: ['Events, facts, skills, fear, in mind: separate systems that fail separately.', 'Dentate separates, CA3 completes, CA1 compares. The hippocampus keeps the index.', 'Place cells and grid cells make a map. Replay in rest and sleep makes it last.', 'A hint that helps points to searching, not storing.'],
 x: [{q: 'A man asks "What is a fork?" and tells well about last weekend. Which dementia?', o: ['Semantic dementia', 'Alzheimer disease', 'Lewy body dementia', 'Vascular dementia'], a: 'Semantic dementia', w: 'Facts are lost, events remain. The front of the temporal lobe shrinks, mostly left.'},
  {q: 'Where do tau tangles of Alzheimer disease begin?', o: ['Entorhinal cortex', 'Motor cortex', 'Cerebellum', 'Visual cortex'], a: 'Entorhinal cortex', w: 'The door to the hippocampus, home of the grid cells. Getting lost is an early sign.'},
  {q: 'What should you do for ten minutes after learning a list?', o: ['Rest quietly', 'Play a loud game', 'Learn a similar list', 'Answer messages'], a: 'Rest quietly', w: 'Replay needs quiet, and a similar list disturbs the first one most.'}],
 r: [['OpenStax 18.3: Explicit memories', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/18-3-explicit-memories-episodic-and-semantic-memories'], ['O\u2019Keefe and Dostrovsky. The hippocampus as a spatial map. Brain Res 1971', 'https://doi.org/10.1016/0006-8993(71)90358-1'], ['Hafting et al. Microstructure of a spatial map in the entorhinal cortex. Nature 2005', 'https://doi.org/10.1038/nature03721'], ['Dewar et al. Brief wakeful resting boosts new memories over the long term. Psychol Sci 2012', 'https://doi.org/10.1177/0956797612441220'], ['Recording: nelpy example data', 'https://github.com/nelpy/example-data']]},

{t: 'Reward, motivation and addiction', m: 10, g: ['Explain the prediction error', 'Separate wanting from liking', 'Describe what addiction does to the circuit'],
 s: [
  {h: 'Better than expected', v: {f: 'nb-pe', cap: 'Dopamine cells of a monkey. Top: juice without warning. Middle: a signal announces it. Bottom: announced, but it does not come.'}, p: `Wolfram Schultz recorded from dopamine cells while a monkey got juice:

1. **Unexpected** juice: a burst.
2. A light announces it: after learning, the burst comes at the **light**. The juice itself gives nothing.
3. Light, but **no** juice: the cells fall **silent** at the moment when it should have come.

So the cells do not report the reward. They report the **difference**:

**what came - what I expected = prediction error**

This is the same rule that engineers use to teach computers to play games. And it explains daily life: a present that you expected gives no joy, and a small surprise makes the day.`, tool: {n: 'Try it: the reward lab', d: 'Train a model cell. Then disappoint it.', h: 'lab.html#nsci/reward'}, q: {q: 'A fully expected reward arrives. Dopamine cells', o: ['do not change their firing', 'fire their strongest burst', 'fall silent for a second', 'die after some weeks'], a: 'do not change their firing', w: 'Error zero: nothing new to learn.'}},
  {h: 'Wanting is not liking', v: {f: 'nb-abuse', cap: 'The cells of the ventral tegmental area and the nucleus accumbens, and where drugs act.'}, p: `A rat without dopamine does not go to its food. It starves beside it. But put sugar on its tongue, and it licks its lips with pleasure as before.

- **Wanting**: dopamine, from the ventral tegmental area to the **nucleus accumbens**. It gives energy for the way.
- **Liking**: small hot spots with opioids and cannabinoids.

In patients the two separate as well:
- **Apathy** in Parkinson disease: nothing is worth the way.
- **Addiction**: wanting grows, liking shrinks. "I do not even enjoy it."
- **Depression**: often both are low.

! Ask two questions, not one: "Do you still **start** things?" and "When you do them, do you **enjoy** them?"`, q: {q: 'A smoker says: "It does not taste any more, but I must." What has grown?', o: ['Wanting', 'Liking', 'Working memory', 'Fear'], a: 'Wanting', w: 'The circuit for drive is strengthened, pleasure is not.'}},
  {h: 'How drugs take the circuit', v: {f: 'nb-nac', cap: 'Dopamine in the accumbens of a rat: food raises it a little, amphetamine many times more.'}, p: `All addictive drugs raise dopamine in the accumbens, each by its own door:

| Drug | Door |
| **Cocaine** | Blocks the way back |
| **Amphetamine** | Pushes dopamine out |
| **Opioids** | Silence the brake (GABA cells) |
| **Nicotine** | Excites the cells directly |
| **Alcohol** | GABA, NMDA, opioids together |
| **Cannabis** | CB1 on the brake |

Food is predicted, and the signal stops. A drug lifts dopamine **by chemistry**. The brain reads: better than expected, **every time**. So the value of all that announces the drug climbs and climbs: the place, the friend, the lighter.

**Speed** decides: smoked and injected drugs reach the brain in seconds and bind most strongly.`, q: {q: 'Why is smoked nicotine more addictive than a plaster?', o: ['It reaches the brain within seconds', 'It is a different chemical molecule', 'It stays in the blood for many days', 'It acts on the kidney and the liver'], a: 'It reaches the brain within seconds', w: 'A fast rise makes a strong teaching signal. A plaster gives a flat level and holds off withdrawal.'}},
  {h: 'Three stages', v: {f: 'nb-koob', cap: 'The cycle of addiction after Koob: intoxication, withdrawal, craving.'}, p: `1. **Intoxication**: accumbens and striatum. Use becomes a **habit**.
2. **Withdrawal**: the brain has pushed back. Dopamine is low, stress systems of the **amygdala** are high. Now he takes it **not to feel bad**.
3. **Craving**: cues wake the wish, and the **prefrontal** brake is weak.

Most people who try a drug do **not** become addicted: about one in three with tobacco, one in four or five with heroin, one in six or seven with alcohol or cocaine, one in eleven with cannabis. **Genes** explain about half of the risk. Early start, trauma and poverty add to it.

Is it a disease or a choice? The circuits change, **and** people recover, often without treatment. Both facts belong together.`, q: {q: 'About how much of the risk of addiction is explained by genes?', o: ['About half', 'Almost none', 'Nearly all', 'One in a hundred'], a: 'About half', w: 'The rest is age at start, stress, access and chance.'}},
  {h: 'What helps', v: {f: 'nb-oper', cap: 'Behaviour that is rewarded grows. Therapy uses the same law.'}, p: `- **Opioids**: **methadone** or **buprenorphine** halve deaths, roughly. Stopping quickly without them is dangerous: tolerance is gone, and the old dose kills.
- **Alcohol**: naltrexone, acamprosate.
- **Tobacco**: varenicline or two kinds of nicotine together.
- **Cocaine**: no drug works well. **Rewards** for clean tests (contingency management) work best.
- Drugs of the **GLP-1** family, made for diabetes and weight, seem to lower the wish for alcohol in first small trials. Not proven yet.

! After prison or a ward without opioids the first two weeks are the most deadly. Give **naloxone** to take home, and say clearly: your old dose can kill you now.

And speak without blame. "A person who uses", not "a junkie". Shame keeps people away from help.`, q: {q: 'Why do many die shortly after detoxification?', o: ['Their tolerance has gone', 'Their liver has stopped', 'The drug has become stronger', 'They have forgotten the pain'], a: 'Their tolerance has gone', w: 'The dose of last month now stops the breathing.'}}],
 k: ['Dopamine cells report the error of prediction: better, as expected, worse.', 'Wanting and liking are two systems.', 'Drugs raise dopamine by chemistry, so the value of cues never stops growing.', 'Methadone and buprenorphine save lives. After a pause the old dose kills.'],
 x: [{q: 'A light predicts juice. Today the juice does not come. At that moment the cells', o: ['fire less', 'fire more', 'fire as at rest', 'fire in sleep rhythm'], a: 'fire less', w: 'Worse than expected. This teaches as well.'},
  {q: 'Which treatment works best for cocaine use?', o: ['Rewards for clean tests', 'High-dose vitamins', 'Methadone', 'Strict punishment'], a: 'Rewards for clean tests', w: 'Contingency management has the best evidence among the methods tested.'},
  {q: 'Opioids raise dopamine because they', o: ['silence the cells that brake it', 'block its way back into the cell', 'replace it at its own receptor', 'stop the enzyme that breaks it down'], a: 'silence the cells that brake it', w: 'Double inhibition again.'}],
 r: [['Schultz, Dayan and Montague. A neural substrate of prediction and reward. Science 1997', 'https://doi.org/10.1126/science.275.5306.1593'], ['OpenStax 14.4: Neurobiology of addiction', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/14-4-neurobiology-of-addiction'], ['Redish. Addiction as a computational process gone awry. Science 2004', 'https://doi.org/10.1126/science.1102384'], ['Sordo et al. Mortality risk during and after opioid substitution treatment. BMJ 2017', 'https://doi.org/10.1136/bmj.j1550']]},

{t: 'Emotion, fear and stress', m: 10, g: ['Say what the amygdala does and does not do', 'Explain good and bad stress', 'Recognise emotion that comes from the brain'],
 s: [
  {h: 'The body comes first?', v: {f: 'nb-theo', cap: 'Three classical ideas: body first, both at once, or body plus an explanation.'}, p: `You see a dog and your heart races. Are you afraid **because** the heart races? William James said yes, in 1884. Cannon said: both at once. Schachter: the body gives the strength, the **mind** gives the name.

Modern view: the brain always reads the state of the body, **interoception**, mainly in the **insula**. Feeling is built from this reading **plus** the situation.

Proof that the body matters: in 2023 mice were given a faster heart by light. They became **anxious**, but only in a risky place, and not if the insula was silenced.

! Chest tight, heart racing, fear of dying: panic, or the **heart**, the lung, the thyroid, a seizure? Same feeling, many causes. ECG first. Attacks of sudden fear of **one minute**, always the same, with a strange rising feeling in the stomach: think of **focal seizures**.`, q: {q: 'Sudden fear for one minute, each time the same, with a rising feeling from the stomach and staring. First thought?', o: ['Focal seizure of the temporal lobe', 'Panic disorder with hyperventilation', 'Overactive thyroid with fast pulse', 'Fear of hospitals since childhood'], a: 'Focal seizure of the temporal lobe', w: 'Panic lasts longer, 10 to 30 minutes, and varies more.'}},
  {h: 'The amygdala', v: {f: 'nb-papez', cap: 'Structures for emotion and memory around the thalamus.'}, p: `An almond in front of the hippocampus. Often called the "fear centre". Better: **"this matters to you"**.

Two ways in:
- **Quick and rough**: by the thalamus. You jump back from the hose.
- **Slow and exact**: by the cortex. It is a hose.

Out: hypothalamus (heart, cortisol), brainstem (freezing), cortex (attention, memory). This is why you remember where you were when something terrible happened.

Patient **S.M.** lost both amygdalae. She does not fear snakes, robbers or horror films, and she stands too close to strangers. Is she without fear? No. When she breathed air with much **CO2**, she had a **panic** attack. Danger from **inside** takes another way.

So it is **not** the only seat of fear. It learns which things outside are a danger.`, q: {q: 'What did the CO2 test in S.M. show?', o: ['Fear is possible without an amygdala', 'The amygdala had grown back again', 'She had pretended for many years', 'CO2 cannot cause fear in people'], a: 'Fear is possible without an amygdala', w: 'An inner alarm reaches the brainstem and insula directly.'}},
  {h: 'The brake on feeling', v: {f: 'nb-vmpfc', cap: 'The prefrontal cortex is connected with the amygdala and the hypothalamus in both directions.'}, p: `The **prefrontal** cortex can calm the amygdala: by learning safety, by seeing the thing in another way, by **putting it into words**.

If the lower front is damaged, people know the rules and do not **feel** them. They joke at funerals, lose their money, hurt their family. Intelligence tests are **normal**.

Emotion without feeling: after stroke, in ALS or MS some patients cry or laugh **without being sad or glad**. This is **pseudobulbar affect**. The brake on the face is lost, not the mood.

! Ask: "When you cry, do you **feel** sad?" If not, it is not depression. An SSRI in low dose often helps within days. Tell patient and family; the relief is great.`, q: {q: 'After a stroke a man bursts into tears at a greeting and says he is not sad. What is it?', o: ['Pseudobulbar affect', 'Major depression', 'Bipolar disorder', 'Delirium'], a: 'Pseudobulbar affect', w: 'The expression has come loose from the feeling.'}},
  {h: 'Good stress, bad stress', v: {f: 'nb-invu', cap: 'Too little and too much are both bad. The best lies in the middle.'}, p: `Stress is not the enemy. **Short**, with an end and some control, it sharpens attention and memory. It becomes harmful when it is **long**, and you **cannot** change anything.

| | Hours | Months |
| **Hippocampus** | Stores better | Dendrites shrink, memory fails |
| **Amygdala** | Alert | Branches grow, fear grows |
| **Prefrontal** | | Loses branches, habits rule |
| **Body** | Sugar, pressure up | Weight, pressure, poor defence |

In animals much of this is **reversible** when the stress ends. Protection comes from sleep, movement, and other **people**. Early care leaves marks for life, good and bad.

Control is the key word. Rats that could stop a shock stayed healthy. Others got exactly the same shocks without control and became ill.`, q: {q: 'Which feature makes stress most harmful?', o: ['Long and without control', 'Short and strong', 'In the morning', 'Together with friends'], a: 'Long and without control', w: 'For patients: give them choices, even small ones, and tell them what comes next.'}},
  {h: 'When it stays: PTSD', v: {f: 'nb-ptsd', cap: 'Re-living, avoiding, being on guard: the three groups of symptoms in PTSD.'}, p: `After a terrible event most people recover within weeks. In some it stays: pictures come back, places are avoided, the body is always on alarm. More than **one month** with loss of function: **PTSD**.

Model: fear was learned too well, and safety is not learned. In groups of patients the amygdala is more active, the lower frontal cortex less, the hippocampus smaller. A **smaller hippocampus** was also found in the healthy **twins** of veterans with PTSD. So it may be a risk, and not only a result.

Treatment that works: **therapy that goes to the memory** (exposure, EMDR). SSRIs help somewhat. **Benzodiazepines do not help** and may harm.

! Do not force anyone to tell everything on the first day. Safety, sleep, people, food. Ask again after a month. And ask about thoughts of suicide, calmly and directly.`, q: {q: 'Which treatment should not be given for PTSD?', o: ['Long-term benzodiazepine', 'Exposure therapy', 'EMDR', 'An SSRI'], a: 'Long-term benzodiazepine', w: 'It can block the new learning of safety and leads to dependence.'}}],
 k: ['Feeling is the reading of the body plus the situation. The insula reads.', 'The amygdala learns what matters. Panic is possible without it.', 'Crying without sadness is pseudobulbar affect, and it can be treated.', 'Long stress without control harms. Control, sleep and people protect.'],
 x: [{q: 'A personality change at 55: rude, sweets all day, no insight, normal memory test. Where is the disease?', o: ['Lower frontal lobe', 'Hippocampus', 'Occipital lobe', 'Cerebellum'], a: 'Lower frontal lobe', w: 'Behavioural frontotemporal dementia. It is often treated as a psychiatric disease for years.'},
  {q: 'What does the twin study say about the small hippocampus in PTSD?', o: ['It can be there before the trauma', 'It proves that stress kills neurons', 'It is an error of the MRI scanner', 'It is found only in women'], a: 'It can be there before the trauma', w: 'Association is not direction.'},
  {q: 'Which area reads the inner state of the body?', o: ['The insula', 'The occipital lobe', 'The cerebellum', 'The corpus callosum'], a: 'The insula', w: 'It lies hidden under the lateral sulcus.'}],
 r: [['OpenStax 13.3: Contribution of brain structures in emotional states', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/13-3-what-is-the-contribution-of-brain-structures-in-emotional-states'], ['Hsueh et al. Cardiogenic control of affective behavioural state. Nature 2023', 'https://doi.org/10.1038/s41586-023-05748-8'], ['Feinstein et al. Fear and panic in humans with bilateral amygdala damage. Nat Neurosci 2013', 'https://doi.org/10.1038/nn.3323'], ['Gilbertson et al. Smaller hippocampal volume predicts vulnerability to trauma. Nat Neurosci 2002', 'https://doi.org/10.1038/nn958']]},

{t: 'Language, decisions and self-control', m: 10, g: ['Describe the two streams of language', 'Explain how evidence becomes a decision', 'Test the frontal lobe'],
 s: [
  {h: 'Two streams', v: {f: 'os-lang', cap: 'The classical areas of language. The newer view adds two streams between them.'}, p: `Broca and Wernicke are in [[Anatomy::course.html#anat/6]]. The newer picture has two roads from the hearing areas:

- **Lower** road, along the temporal lobe: from sound to **meaning**. Both sides help.
- **Upper** road, by the arcuate bundle to the frontal lobe: from sound to **speaking**. Mostly left. You need it to repeat a new word.

Two corrections to the old story:
- A lesion of **Broca's area alone** gives only a short trouble. Lasting Broca aphasia needs a larger lesion, with the insula and the white matter.
- Language is left in about **95%** of right-handers and **70%** of left-handers.

Prediction helps: before a sentence ends, the brain expects the last word. A wrong one gives the **N400** of [[lecture 11::course.html#consc/11]].`, q: {q: 'A patient understands all and speaks, but cannot repeat a sentence. Which road is cut?', o: ['The upper one', 'The lower one', 'The optic one', 'The pyramidal one'], a: 'The upper one', w: 'Conduction aphasia. He hears his errors and tries again and again.'}},
  {h: 'Language is not thought', v: {lab: 'consc/maps/nets', s: 10, cap: 'Language areas lie in the frontal and temporal lobe, near areas for other tasks but separate from them.'}, p: `Do you need words to think? People with **global aphasia**, who have almost no language left, can still add numbers, play chess, plan, and understand what another person believes.

And MRI in healthy people shows: the areas for language are active for **sentences**, written, heard or signed, and not for sums, music or logic.

So language is a wonderful tool to **share** thought. It is not thought itself.

! This matters at the bed. "He does not understand" may be a failure of **words** only. Use pictures, gestures, a drawing, yes and no cards. Do not speak about him in front of him. And a patient with aphasia can often still **decide** about his own life, if you take the time to ask in his way.`, q: {q: 'What can many people with global aphasia still do?', o: ['Play chess', 'Read a newspaper', 'Write a letter', 'Tell a story'], a: 'Play chess', w: 'Logic and planning can survive without language.'}},
  {h: 'How a decision is made', v: {f: 'nb-nets', cap: 'Principles of circuits. Feedback and competition let many weak hints grow into one choice.'}, p: `A monkey sees a cloud of moving dots. Most move at random, some to the left. Which way? He answers with his eyes.

Cells in the parietal cortex **climb** slowly as the evidence comes in, faster when it is clear. When they reach a **border**, he decides.

This one picture explains a lot:
- **Clear** evidence: fast and right. **Weak**: slow and often wrong.
- **Low border**: fast but careless. **High border**: careful but slow. You can shift it by will. It is the trade between speed and accuracy.
- **Bias**: start nearer to one border and you choose it more often.

A doctor does the same. The first idea raises the starting point. Later facts have to fight against it. This is **anchoring**, the commonest thinking error at the bed.

! Before you close: "**What else could it be? What does not fit?**"`, q: {q: 'You must be quick in an emergency. In the model you', o: ['lower the border', 'raise the border', 'collect no evidence', 'move to the other side'], a: 'lower the border', w: 'You accept more errors for more speed. That is right only when waiting is worse.'}},
  {h: 'The brake and the plan', v: {f: 'nb-exec', cap: 'Regions of the prefrontal cortex, each with its own part in control.'}, p: `**Executive functions**: hold in mind, **inhibit**, **switch**. Where they fail:

| Region | Patient |
| **Upper side** | Cannot plan, loses the thread, repeats |
| **Lower front** | Rude, impulsive, bad choices |
| **Middle** | No drive, hardly speaks |

Three tests, three minutes:
1. **Words with S** in one minute: normal more than about 11.
2. **Fist, edge, palm**, in a row, by his own.
3. **Go / no-go**: "Tap once when I tap once. Do **not** tap when I tap twice."

**ADHD**: the brake matures later by some years, and dopamine and noradrenaline signals are weaker. Stimulants raise them, and so the **prefrontal** cortex works better. They do not calm by a miracle. They strengthen the brake.`, q: {q: 'Which test shows a weak brake best?', o: ['Go / no-go', 'Reading a text', 'Naming a watch', 'Knee reflex'], a: 'Go / no-go', w: 'The wish to tap along must be held back.'}},
  {h: 'Myths to throw away', v: {lab: 'consc/maps/nets', s: 15, cap: 'Most tasks use networks on both sides.'}, p: `- **"We use 10% of the brain."** No. Every part is active within a day, and almost every lesion costs something.
- **"Left-brain and right-brain people."** No. Language leans left and attention in space leans right, but people do not have one dominant half.
- **"Learning styles."** Tests do not show that visual types learn better with pictures. **Testing yourself** and **spacing** help all.
- **"Mirror neurons explain empathy and autism."** They exist in monkeys and probably in man. The large claims are not supported.
- **"Willpower is a tank that runs empty."** Large repeats found a very small effect or none.
- **"Multitasking."** For two things that need thought, you **switch**, and each switch costs time and errors.

Ask for each: **what would have proved it wrong, and did somebody try?**`, q: {q: 'Which way of learning is best supported?', o: ['Testing yourself, with pauses', 'Matching your learning style', 'Reading the text three times', 'Music made for the right half'], a: 'Testing yourself, with pauses', w: 'Recall strengthens the memory more than seeing it again.'}}],
 k: ['Lower road to meaning, upper road to speaking. Broca aphasia needs more than the Broca area.', 'Language and thought can separate: ask the aphasic patient in another way.', 'A decision is evidence that climbs to a border. The first idea biases the start.', 'Inhibit, switch, hold: three short tests for the frontal lobe.'],
 x: [{q: 'Your first idea is migraine. Later you find fever and a stiff neck but stay with migraine. Which error?', o: ['Anchoring', 'Neglect', 'Apraxia', 'Summation'], a: 'Anchoring', w: 'The start was too close to one border. This error can cost a life in meningitis.'},
  {q: 'A man names 4 words with S in a minute and repeats the same one. Which lobe?', o: ['Frontal', 'Parietal', 'Occipital', 'Cerebellum'], a: 'Frontal', w: 'Fluency and perseveration test the prefrontal cortex. Check that his language is intact.'},
  {q: 'Which statement is true?', o: ['Language is left in most left-handers too', 'We use one tenth of our brain at a time', 'Each person has one dominant half for all', 'Broca area damage alone causes mutism'], a: 'Language is left in most left-handers too', w: 'About 70%.'}],
 r: [['Hickok and Poeppel. The cortical organization of speech processing. Nat Rev Neurosci 2007', 'https://doi.org/10.1038/nrn2113'], ['Fedorenko et al. Language is primarily a tool for communication rather than thought. Nature 2024', 'https://doi.org/10.1038/s41586-024-07522-w'], ['Gold and Shadlen. The neural basis of decision making. Annu Rev Neurosci 2007', 'https://doi.org/10.1146/annurev.neuro.29.051605.113038'], ['OpenStax 19.6: Executive functions', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/19-6-how-do-we-use-executive-functions-to-make-decisions-and-achieve-goals'], ['Pashler et al. Learning styles: concepts and evidence. Psychol Sci Public Interest 2008', 'https://doi.org/10.1111/j.1539-6053.2009.01038.x']]},

{t: 'Clock, hunger and heat: keeping the body steady', m: 10, g: ['Explain the body clock and how light sets it', 'Say what makes us hungry and full', 'Separate fever from heat stroke'],
 s: [
  {h: 'A clock made of genes', v: {f: 'nb-clock', cap: 'CLOCK and BMAL1 switch on PER and CRY. These build up and switch their own makers off. One round takes about a day.'}, p: `Put a person in a cave without light and clocks. He goes on sleeping and waking, in rounds of about **24.2 hours**. The clock is **inside**.

Nearly every cell has it: two proteins switch on two others, which slowly build up and **switch off** their own makers. They decay, and it starts again. One round, one day. Nobel Prize 2017.

The conductor is the **suprachiasmatic nucleus** in the hypothalamus, 20,000 cells above the crossing of the optic nerves. Destroy it, and a hamster sleeps at random. Give it the nucleus of another hamster, and it gets the **rhythm of the donor**.

Stroke and heart attack come most often in the **morning** hours. Cluster headache comes by the clock.`, q: {q: 'A hamster without its clock gets the nucleus of a donor with a 20-hour day. It now lives', o: ['in days of 20 hours', 'in days of 24 hours', 'without any rhythm', 'only during the night'], a: 'in days of 20 hours', w: 'The rhythm belongs to the nucleus.'}},
  {h: 'Light sets it', v: {f: 'nb-light', cap: 'Special ganglion cells report brightness to the clock, and the pineal gland releases melatonin in the dark.'}, p: `In 2002 a third kind of light cell was found in the eye: **ganglion cells** with their own pigment, **melanopsin**, most sensitive to **blue**. They do not make pictures. They tell the clock how bright it is. Some blind people still have them, and their clock runs well. Those without any light signal drift around the day: **non-24 disorder**.

- **Morning** light sets the clock **earlier**.
- **Evening** light sets it **later**.
- **Melatonin** says "night". It is a signal and not a strong sleeping drug.

! Teenager who cannot sleep before 2 and not wake at 7: not lazy, a **late clock**. Bright light after waking, little light in the evening, 0.5 mg melatonin some hours **before** the usual sleep time, the same wake time every day.`, q: {q: 'You want to sleep earlier. When do you take bright light?', o: ['Right after waking', 'Late in the evening', 'In the middle of the night', 'The time does not matter'], a: 'Right after waking', w: 'Light in the evening does the opposite.'}},
  {h: 'Two forces of sleep', v: {f: 'nb-flip', cap: 'Sleep and waking centres hold each other down. So the brain is clearly awake or clearly asleep.'}, p: `- **Pressure**: the longer you are awake, the more **adenosine** collects. Sleep removes it. **Caffeine** hides it: it blocks the receptor. The pressure is still there, and comes back in the evening.
- **Clock**: says when.

The switch between them is a seesaw. The **VLPO** sleeps the brain, the arousal nuclei wake it, and each holds the other down. **Orexin** keeps the seesaw from tipping by chance. Without it: **narcolepsy**.

The half-life of caffeine is about **5 hours**. A coffee at 5 in the afternoon is half there at 10.

Seventeen hours awake impair you like about 0.5 per mille of alcohol. Sleep stages and disorders are in [[the sleep course::course.html#sleep/1]].`, q: {q: 'How does caffeine keep you awake?', o: ['It blocks the receptor for adenosine', 'It removes the adenosine for ever', 'It replaces orexin in the brain', 'It switches off the body clock'], a: 'It blocks the receptor for adenosine', w: 'The sleep pressure goes on building behind it.'}},
  {h: 'Hungry or full', v: {f: 'nb-hunger', cap: 'In the arcuate nucleus two groups of cells work against each other: AgRP says eat, POMC says enough.'}, p: `| Signal | From | Says |
| **Ghrelin** | Empty stomach | Eat |
| **CCK, PYY, GLP-1** | Gut, after food | Enough |
| **Leptin** | Fat tissue | Stores are full |
| **Insulin** | Pancreas | Energy is here |

They meet in the **arcuate nucleus**, where the barrier is thin. **AgRP** cells: eat. **POMC** cells: stop. Switch on AgRP cells with light, and a full mouse eats at once.

Children born **without leptin** are never full. With leptin they become normal. But in common obesity leptin is **high**, and the brain no longer listens. So leptin does not help there.

Drugs like GLP-1 (**semaglutide**) act in the brainstem and the hypothalamus: about **15%** less weight in a year and a half. When stopped, most of it returns. So body weight is defended by the brain and is not simply a matter of will.`, q: {q: 'Why does leptin not help in common obesity?', o: ['The level is high, the brain does not answer', 'The stomach destroys it within a few minutes', 'The fat tissue has stopped to produce it', 'It works only in animals that are asleep'], a: 'The level is high, the brain does not answer', w: 'Leptin resistance, like insulin resistance.'}},
  {h: 'Heat', v: {f: 'nb-vmpo', cap: 'Experiments in mice: a small group of cells in the front of the hypothalamus can drive fever.'}, p: `The front of the **hypothalamus** is the thermostat.

- **Fever**: the **set point** is raised by prostaglandin E2. The patient **shivers** and feels cold while he gets hotter. Paracetamol and ibuprofen lower the set point.
- **Heat stroke**: the set point is **normal**, the body cannot lose the heat. Paracetamol is **useless**. Above 40 °C with confusion: **cool first**, ice water or wet skin and fan, then transport.

Other causes of heat without fever: serotonin syndrome, neuroleptic malignant syndrome, malignant hyperthermia, cocaine, thyroid storm.

! Hot, **dry or wet**, confused, in summer or during the Hajj: start cooling **now**. Each minute above 40 °C costs cells, first the Purkinje cells of the cerebellum. Some survivors keep an ataxia.`, q: {q: 'A pilgrim is confused at 41.5 °C. Which first step?', o: ['Cool him at once', 'Paracetamol by mouth', 'Blood cultures and wait', 'A blanket against shivering'], a: 'Cool him at once', w: 'Heat stroke. The goal is below 39 °C within about half an hour. Look for infection afterwards.'}}],
 k: ['A clock of genes in each cell, led by the suprachiasmatic nucleus.', 'Morning light shifts earlier, evening light later. Melatonin is a signal.', 'Adenosine is the pressure, caffeine hides it, orexin holds the switch.', 'Fever raises the set point, heat stroke does not: cool, do not give paracetamol.'],
 x: [{q: 'Which cells of the eye set the clock?', o: ['Ganglion cells with melanopsin', 'Cones for red light', 'Cells of the lens', 'Cells of the optic disc'], a: 'Ganglion cells with melanopsin', w: 'Many blind people still have them. Think of this before an eye is removed.'},
  {q: 'A patient shivers under three blankets and his temperature climbs. What has happened?', o: ['The set point has gone up', 'The sweat glands have failed', 'The room is too cold for him', 'The muscles are diseased'], a: 'The set point has gone up', w: 'He makes heat until the new target is reached.'},
  {q: 'Which peptide says "eat"?', o: ['Ghrelin', 'Leptin', 'PYY', 'GLP-1'], a: 'Ghrelin', w: 'It rises before meals.'}],
 r: [['OpenStax 15.2: Where are rhythms in the brain?', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/15-2-where-are-rhythms-in-the-brain'], ['OpenStax 16.4: Neural control of feeding behavior', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/16-4-neural-control-of-feeding-behavior'], ['Ralph et al. Transplanted suprachiasmatic nucleus determines circadian period. Science 1990', 'https://doi.org/10.1126/science.2305266'], ['Wilding et al. Once-weekly semaglutide in adults with overweight or obesity. N Engl J Med 2021', 'https://doi.org/10.1056/NEJMoa2032183'], ['Epstein and Yanovich. Heatstroke. N Engl J Med 2019', 'https://doi.org/10.1056/NEJMra1810762']]}
]});
window.COURSES.nsci.units.push({n: 'How we know', d: 'The tools behind every sentence of this course, and how to read a new one.', l: [
{t: 'Tools of the laboratory', m: 10, g: ['Match a question to a method', 'Separate watching from changing', 'Say what a wiring map can and cannot tell'],
 s: [
  {h: 'Listening to cells', v: {f: 'nb-volt', cap: 'One electrode in the cell, one outside. The patch pipette works in this way.'}, p: `| Method | Hears | Price |
| **Patch clamp** | One cell, each channel | Slow, one by one |
| **Wire or silicon probe** | Spikes of hundreds of cells | Only from outside |
| **Calcium imaging** | Thousands, as flashes of light | Slow, no single spikes |
| **EEG** | Millions together | Blurred |

The **patch clamp** (Nobel Prize 1991) presses a fine glass pipette on a cell and sucks. The seal is so tight that the current of **one channel** can be seen. The real neurons of this course were recorded so.

**Neuropixels** probes are thinner than a hair and have about a thousand contacts. They record hundreds of cells at once, also in people during brain surgery.

More cells, less detail: there is no method that gives everything.`, tool: {n: 'Look again: real neurons', d: 'Whole-cell recordings of three cells.', h: 'lab.html#nsci/cells/pace'}, q: {q: 'You want to know how a drug changes one type of channel. Which method?', o: ['Patch clamp', 'EEG', 'Functional MRI', 'Calcium imaging'], a: 'Patch clamp', w: 'Only it measures the current through the channels directly.'}},
  {h: 'Switching cells on and off', v: {f: 'nb-opto', cap: 'Two groups of cells in the hypothalamus of mice, switched on by light: one makes the mouse eat, the other makes it stop.'}, p: `Watching shows what goes **together**. To show a **cause**, you must change something.

- **Optogenetics**: a light channel from algae is put by a virus into one cell type. Blue light, and only these cells fire, to the millisecond.
- **Chemogenetics (DREADD)**: a designed receptor and a designed drug. Slower, for hours, without a cable.
- **Lesion or cooling**: old, still useful.
- In **people**: lesions by disease, TMS, electrodes in surgery and deep brain stimulation.

| Question | Needs |
| Is it **active** in the task? | Recording |
| Is it **needed**? | Switch off |
| Is it **enough**? | Switch on |

A paper that shows only the first should not claim the other two.`, q: {q: 'Cells fire whenever a mouse drinks. What can you say?', o: ['They go together with drinking', 'They are needed for drinking', 'They are enough for drinking', 'They are the seat of thirst'], a: 'They go together with drinking', w: 'Now switch them off and on.'}},
  {h: 'Reading genes, cell by cell', v: {f: 'nb-glia', cap: 'The old list of cell types was short. Now there are thousands.'}, p: `Each cell reads only some of its genes. **Single-cell sequencing** counts the copies in thousands of cells at once. Cells with the same pattern make a **type**.

In **2023** a first atlas of the whole human brain appeared: more than **3,000** groups of cells, most of them not in the cortex but deep in the brain. Nobody yet knows what most of them do.

Why it matters for patients:
- It shows **which** cells read a risk gene. For late Alzheimer disease mostly **microglia**.
- It makes drugs and gene carriers possible that reach **one type** of cell.

**Organoids** are small clumps of human nerve tissue grown from skin cells. They help to study microcephaly or epilepsy genes. They are **not** small brains: no vessels, no senses, no usual layers.`, q: {q: 'What is a brain organoid?', o: ['Nerve tissue grown from stem cells', 'A very small brain from an embryo', 'A computer model of the cortex', 'A slice of brain from surgery'], a: 'Nerve tissue grown from stem cells', w: 'Useful, with clear limits.'}},
  {h: 'The wiring map', v: {f: 'cs-conn', cap: 'The coarse version in living people: which areas act together. A true connectome shows each synapse.'}, p: `Cut a brain into slices a thousand times thinner than a hair, photograph each with an electron microscope, and let a computer follow each fibre: a **connectome**.

| Year | Animal | Size |
| 1986 | Worm | 302 neurons |
| 2024 | Fruit fly | **139,255** neurons, about 50 million synapses |
| 2025 | Mouse | One cubic millimetre: about 200,000 cells, half a billion synapses |
| Man | Whole brain | 86 billion, out of reach |

Does the map explain the animal? We know every wire of the worm since 40 years and still cannot fully predict what it does. The map does not show **how strong** a synapse is, which **modulators** are around, or what happened before.

A street map is not the traffic. But without it you get lost.`, q: {q: 'What does a connectome not show?', o: ['How strong each synapse is at the moment', 'Which neurons are linked with which', 'How many neurons the tissue contains', 'Where the synapses lie on the cells'], a: 'How strong each synapse is at the moment', w: 'Structure is not activity.'}},
  {h: 'From mouse to man', v: {f: 'sl-fnd-fmri', cap: 'In people we mostly have indirect methods, and lesions as experiments of nature.'}, p: `Why animals? Genes, cells and channels are very similar. Most of this course comes from squid, snail, rat, cat and monkey.

Why **care**? Many treatments that worked in mice failed in people: for stroke, ALS, Alzheimer, pain. Reasons:
- Mice are young and healthy, patients are old.
- The disease is **copied**, and the copy is not the disease.
- Small studies without blinding look too good.

Three cautious rules:
1. Same in **two** animal species is better than in one.
2. Human **genes** that point to the same target make success about twice as likely.
3. A change in a blood value is not yet a better life.

! When a patient shows you a newspaper: "**In whom** was it tested? **How many**? Compared with **what**?" Take the hope seriously, and the numbers too.`, q: {q: 'A drug saves mice after stroke. What is the fair answer to a patient?', o: ['Promising, not yet shown in people', 'It will be in the hospital next year', 'It is useless because it is a mouse', 'He should buy it on the internet'], a: 'Promising, not yet shown in people', w: 'More than a thousand substances helped in animals with stroke, hardly any in man.'}}],
 k: ['Few cells in detail or many cells coarsely: choose by the question.', 'Active, needed, enough: recording, switching off, switching on.', 'Thousands of cell types are known by genes, most without a known job.', 'A wiring map shows who talks with whom, not what is said.'],
 x: [{q: 'Switching a group of cells off stops a behaviour. This shows that they are', o: ['needed', 'enough', 'the only ones', 'older than others'], a: 'needed', w: 'The heart is needed for seeing as well. Needed does not mean special.'},
  {q: 'How many neurons had the first complete connectome?', o: ['302', '139,255', '20,000', '86 billion'], a: '302', w: 'The worm C. elegans.'},
  {q: 'Which method works in the brain of a walking mouse with one cell type only?', o: ['Optogenetics', 'CT', 'EEG', 'Lumbar puncture'], a: 'Optogenetics', w: 'The gene decides the cell type, the light decides the moment.'}],
 r: [['Dorkenwald et al. Neuronal wiring diagram of an adult brain. Nature 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446842'], ['Siletti et al. Transcriptomic diversity of cell types across the adult human brain. Science 2023', 'https://doi.org/10.1126/science.add7046'], ['The MICrONS Consortium. Functional connectomics spanning multiple areas of mouse visual cortex. Nature 2025', 'https://doi.org/10.1038/s41586-025-08790-w'], ['Minikel et al. Refining the impact of genetic evidence on clinical success. Nature 2024', 'https://doi.org/10.1038/s41586-024-07316-0']]},

{t: 'Networks, models, and how to read a paper', m: 11, g: ['Explain the brain as a network', 'Say what a model is good for', 'Judge a neuroscience paper in five questions'],
 s: [
  {h: 'Small worlds and hubs', v: {f: 'cs-conn', cap: 'Resting networks. Dense blocks, and a few areas that connect them.'}, p: `Describe the brain like a net of cities: **nodes** and **links**.

- Most links are **short**: cheap.
- A few are **long**: they make every place reachable in a few steps. This is a **small world**, as in air traffic.
- Some nodes are **hubs** with many links: precuneus, upper frontal, thalamus.

Hubs are strong and **in danger**. They use the most energy. Amyloid collects there, and damage at a hub disturbs more than damage elsewhere. Losing a small airport is annoying, losing the largest one stops the country.

A lesion also changes places **far away** that have lost their input. Von Monakow called this **diaschisis** in 1914. So symptoms come from the **network** of a lesion. Strokes in different places can cause the same symptom if they belong to one network.`, q: {q: 'Why can two lesions in different places cause the same symptom?', o: ['They belong to the same network', 'They have the same size on MRI', 'They were caused by one artery', 'They lie in the same hemisphere'], a: 'They belong to the same network', w: 'This idea now guides the choice of targets for stimulation.'}},
  {h: 'Rhythm and balance', v: {eeg: 'closed', t: 0, win: 8, cap: 'Alpha waves with closed eyes: many cells in one rhythm.'}, p: `Excitation calls inhibition, inhibition lets go, excitation returns. Such a pair **swings** by itself. With fast inhibition the swing is quick (**gamma**), with slower loops it is slow (**beta, alpha**).

What is rhythm good for?
- A message that arrives in the **good phase** is heard better.
- Two areas that swing together can talk.
- It may also be just the **sound of the machine**, as a motor hums. In many cases we do not know.

And the brain works near a **border**: a little less activity and it falls silent, a little more and it seizes. At such a border a net can answer to the smallest and the largest input. An attractive idea, called **criticality**, and still argued about.

More on rhythms in [[lecture 3 of Consciousness::course.html#consc/3]].`, q: {q: 'What is needed for a simple neural rhythm?', o: ['Excitation and delayed inhibition', 'Two hemispheres joined together', 'A pacemaker cell in the heart', 'Conscious attention to a beat'], a: 'Excitation and delayed inhibition', w: 'The brake must come a little late. Then the pair swings.'}},
  {h: 'Models', v: {f: 'nb-nets', cap: 'Five principles of neural circuits. A model keeps some of them and leaves out the rest.'}, p: `You used several: the **spike** lab, the **synapse** lab, the **reward** lab. A model is a claim in numbers: "if it works like this, **that** must follow."

David Marr asked three questions about any machine that thinks:
1. **What** problem does it solve, and why?
2. **Which rule** does it use?
3. **How** is it built from cells?

A full list of spikes without question 1 is like studying feathers to understand flight.

**Artificial networks** began as a simple picture of neurons. Today nets trained to see or to predict words resemble, in part, the activity of our visual and language areas. But they learn from far more examples, use far more energy, and do not have a body or modulators. Alike in the answer does not mean alike in the way.

"All models are wrong, but some are useful." Ask each: **for what**?`, q: {q: 'What makes a model useful?', o: ['It predicts something you can test', 'It contains every known detail', 'It looks exactly like the brain', 'It can never be shown to be wrong'], a: 'It predicts something you can test', w: 'A map of the size of the country helps nobody.'}},
  {h: 'Five questions to a paper', v: {f: 'cs-n400', cap: 'An average curve looks clean. Ask for the number of people and for the spread.'}, p: `1. **What exactly was compared?** Was there a fair control?
2. **How many?** A review in 2013 estimated the power of typical neuroscience studies at about **20%**: most true effects are missed, and those found are exaggerated.
3. **Was it planned before?** Look for a registration. Twenty outcomes and one star is chance.
4. **Was it repeated** by others, or in a second group?
5. **Needed, enough, or only together?**

Two special traps:
- **Brain pictures** convince by looking good. In 2009 a dead salmon showed "activity" in fMRI, because nobody had corrected for many tests.
- **Brain and behaviour** across people: stable links between brain scans and personality or intelligence need **thousands** of people, as shown in 2022. A study with 25 is mostly noise.

Read first the **figures**, then the methods, then the claims.`, q: {q: '20 people, 40 tests, one result at p = 0.04. What do you think first?', o: ['It may well be chance', 'It is proved at 96%', 'It is a large effect', 'It is a fraud for sure'], a: 'It may well be chance', w: 'With 40 tests you expect about two such results from nothing.'}},
  {h: 'Where to go now', v: {lab: 'consc/maps/nets', s: 14, cap: 'You know the cells, the chemistry and the circuits. Next: how they make a mind that is awake.'}, p: `You have gone from an ion to a decision. The next step asks how all this becomes **experience**: [[the Consciousness course::course.html#consc/1]].

What to keep from this course, in seven lines:
- Ions pull the voltage, channels choose which ion.
- A neuron adds and decides. The receptor gives the meaning.
- Glutamate and GABA say what, modulators say how.
- Use decides what stays, in the child and in the adult.
- The brain reports change, predicts, and learns from **error**.
- Brakes matter more than engines.
- Together is not because.

! In the clinic the best neuroscience tool is still a **good history**: what, where, how fast, what else. Time course tells the cause, signs tell the place.`, q: {q: 'Which two things do the time course and the signs tell you?', o: ['The cause and the place', 'The price and the risk', 'The age and the weight', 'The drug and the dose'], a: 'The cause and the place', w: 'Ask "where is the lesion?" and "what is it?" as two separate questions.'}}],
 k: ['Short links, some long ones, a few hubs. Hubs are strong and in danger.', 'Excitation with delayed inhibition makes rhythm.', 'A good model predicts something that can fail.', 'Compared with what, how many, planned, repeated, needed or only together?'],
 x: [{q: 'Why did a dead salmon show activity in the scanner?', o: ['Many tests without correction', 'The fish was not fully dead', 'The scanner was too weak', 'Fish blood has more iron'], a: 'Many tests without correction', w: 'With 100,000 points some pass the border by chance.'},
  {q: 'Which question belongs to the first level of Marr?', o: ['What problem is solved, and why?', 'Which channel opens the cell?', 'How many synapses are there?', 'How fast does the axon conduct?'], a: 'What problem is solved, and why?', w: 'The other three belong to the building.'},
  {q: 'A study of 25 students links a brain area with honesty. What is missing most?', o: ['A repeat with many more people', 'A more colourful brain picture', 'A longer list of references', 'A new name for the area'], a: 'A repeat with many more people', w: 'Such links are small and need thousands.'}],
 r: [['Button et al. Power failure: why small sample size undermines neuroscience. Nat Rev Neurosci 2013', 'https://doi.org/10.1038/nrn3475'], ['Marek et al. Reproducible brain-wide association studies require thousands of individuals. Nature 2022', 'https://doi.org/10.1038/s41586-022-04492-9'], ['Fox. Mapping symptoms to brain networks with the human connectome. N Engl J Med 2018', 'https://doi.org/10.1056/NEJMra1706158'], ['OpenStax 2.2: Neural circuits', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-2-neural-circuits']]}
]});
