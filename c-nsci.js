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
  {h: 'Hungry, with an empty cupboard', v: {f: 'nb-bbb', cap: 'Sugar needs a carrier to cross the wall. Oxygen passes freely.'}, p: `The brain has almost no store. When the heart stops, consciousness is gone in about **10 seconds**, and cells begin to die within minutes.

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
