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
  {h: 'Switching it off', v: {f: 'nb-life', cap: 'Number 6 and 7: taken up again, or broken down.'}, p: `A message that does not stop is no message. Three ways to end it:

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
