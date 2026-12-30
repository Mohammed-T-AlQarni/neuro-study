/* Course: anatomy and physiology. Written for this site from standard teaching, checked against OpenStax Anatomy and Physiology 2e. */
(window.COURSES = window.COURSES || {}).anat = {n: 'Anatomy and physiology', short: 'Anatomy', lead: 'From one nerve cell to the whole nervous system. Every lecture ends at the bedside, so you know why each part matters.',
note: 'Text written for this site. Figures: OpenStax Anatomy and Physiology 2e (CC BY 4.0) and open research atlases, credited under each picture.',
units: [
{n: 'How neurons work', d: 'Cells, signals, synapses and muscle.', l: [
 {t: 'Cells of the nervous system', m: 12, g: ['Name the parts of a neuron and what each one does', 'Match each glial cell to its job and to a disease', 'Tell grey matter from white matter and central from peripheral'],
  s: [
   {h: 'Two systems, one network', v: {f: 'os-ns', cap: 'Central nervous system: brain and spinal cord. Everything outside is peripheral.'}, p: `The **central nervous system** is the brain and spinal cord. The **peripheral nervous system** is every nerve and ganglion outside them.

The split matters because the two sides heal differently, are wrapped by different cells and get different diseases. Peripheral axons can regrow, about 1 mm a day. Central axons hardly regrow at all.

A cluster of cell bodies is a **nucleus** in the centre and a **ganglion** in the periphery. A bundle of axons is a **tract** in the centre and a **nerve** in the periphery.`},
   {h: 'The neuron: collect, decide, send', v: {f: 'os-neuron', cap: 'Signals enter at the dendrites and leave at the synapse.'}, p: `- **Dendrites** collect input from thousands of other cells.
- **Cell body** makes proteins and adds up the input.
- **Axon hillock** decides. If the sum passes threshold, a spike starts here.
- **Axon** carries the spike, sometimes for more than a metre.
- **Terminal** releases transmitter onto the next cell.

Proteins are made only in the cell body and are shipped down the axon. The longest axons run out of supply first, which is why metabolic and toxic neuropathies start in the toes.`, q: {q: 'Why does diabetic neuropathy start in the feet?', o: ['The longest axons fail first', 'Foot nerves have no myelin', 'The feet have more nerve endings', 'Cold slows the nerves'], a: 'The longest axons fail first', w: 'Supply and repair depend on transport from the cell body. The longer the axon, the more fragile it is: length-dependent neuropathy.'}},
   {h: 'Glia of the brain and cord', v: {f: 'os-glia', cap: 'The four glial cells of the central nervous system.'}, p: `| Cell | Job | When it goes wrong |
| Astrocyte | Feeds neurons, clears glutamate and potassium, supports the blood-brain barrier | Aquaporin-4 on its feet is the target in NMOSD; gliomas |
| Oligodendrocyte | Makes myelin for many axons at once | Lost in multiple sclerosis |
| Microglia | Resident immune cell | Active at the edge of chronic MS plaques |
| Ependymal cell | Lines the ventricles; helps make and move CSF | Ependymoma |

One oligodendrocyte wraps up to about 50 axon segments, so losing one cell strips many axons.`},
   {h: 'Glia of the nerves', v: {f: 'os-glia-p', cap: 'Schwann cells wrap the axon. Satellite cells surround cell bodies in ganglia.'}, p: `**Schwann cells** make myelin outside the centre. Each one wraps a single stretch of a single axon, and after an injury it guides the axon as it regrows.

**Satellite cells** surround neurons in the ganglia.

! Multiple sclerosis attacks central myelin; Guillain-Barré syndrome attacks peripheral myelin. The optic nerve is myelinated by oligodendrocytes, so it is central tissue. That is why MS causes optic neuritis and Guillain-Barré does not.`},
   {h: 'Grey and white matter', v: {f: 'os-gw', cap: 'A real brain, cut to show grey matter on the surface and white matter beneath.'}, p: `**Grey matter** is cell bodies, dendrites and synapses. **White matter** is myelinated axons; the fat in myelin makes it pale.

In the brain, grey matter lies on the surface (cortex) and in deep nuclei. In the cord it is the other way round: grey in the middle, white outside.

Grey matter uses far more oxygen, so it dies first when blood flow stops. Loss of the line between grey and white is one of the earliest CT signs of a stroke.`}],
  k: ['A neuron collects, decides, conducts and releases.', 'Oligodendrocyte: central myelin, many axons. Schwann cell: peripheral myelin, one stretch of one axon.', 'Long axons fail first, so neuropathy starts in the toes.', 'The optic nerve is part of the central nervous system.'],
  x: [{q: 'Which cell makes myelin in the optic nerve?', o: ['Oligodendrocyte', 'Schwann cell', 'Astrocyte', 'Microglia'], a: 'Oligodendrocyte', w: 'The optic nerve grows out of the brain, so it has central myelin.'}, {q: 'Antibodies against aquaporin-4 hit which cell?', o: ['Astrocyte', 'Oligodendrocyte', 'Neuron', 'Ependymal cell'], a: 'Astrocyte', w: 'Aquaporin-4 sits on astrocyte feet around blood vessels. The disease is neuromyelitis optica spectrum disorder.'}, {q: 'Where does a spike normally start?', o: ['Axon hillock', 'Dendrite', 'Terminal', 'Node of Ranvier'], a: 'Axon hillock', w: 'It has the most sodium channels, so it reaches threshold first.'}, {q: 'A cluster of nerve cell bodies outside the brain and cord is called a', o: ['Ganglion', 'Nucleus', 'Tract', 'Plexus'], a: 'Ganglion', w: 'In the centre the same thing is called a nucleus.'}],
  r: [['OpenStax: basic structure and function of the nervous system', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-1-basic-structure-and-function-of-the-nervous-system'], ['OpenStax: nervous tissue', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue']]},
 {t: 'Resting voltage and the spike', m: 14, g: ['Explain why a resting neuron sits near -70 mV', 'Walk through the four phases of an action potential', 'Predict what channel-blocking drugs do'],
  s: [
   {h: 'A charged membrane', v: {f: 'os-rmp', cap: 'The inside of a resting neuron is about 70 mV negative to the outside.'}, p: `Two things set the resting voltage:

- The **sodium-potassium pump** pushes 3 sodium out and 2 potassium in, using ATP. This builds the gradients.
- **Leak channels** let potassium drift out. Each potassium that leaves takes a positive charge with it, so the inside turns negative.

At rest the membrane is mostly permeable to potassium, so the voltage sits close to potassium's own balance point, about -90 mV. A small sodium leak brings it up to about **-70 mV**.

The pump uses most of the brain's energy. Stop the blood and it fails within minutes: sodium and water flood in and the cell swells. That is **cytotoxic oedema**, the bright area on a diffusion MRI.`},
   {h: 'Channels that open with voltage', v: {f: 'os-chan', cap: 'A voltage-gated channel opens when the membrane becomes less negative.'}, p: `Voltage-gated **sodium channels** open quickly and then lock themselves shut. Voltage-gated **potassium channels** open slowly and close slowly. That difference in timing is the whole spike.`},
   {h: 'The action potential', v: {hh: 0, cap: ''}, p: `1. **Threshold.** Input lifts the voltage to about -55 mV.
2. **Rise.** Sodium channels open, sodium rushes in, more channels open. The voltage shoots to about +30 mV.
3. **Fall.** Sodium channels lock. Potassium channels open and potassium leaves.
4. **Undershoot.** Potassium channels are slow to close, so the voltage dips below rest.

It is **all or nothing**. A stronger stimulus does not make a taller spike; it makes more spikes per second.

Use the buttons on the plot: try "Too weak", then "Two shocks, close".`, q: {q: 'What ends the rising phase of the spike?', o: ['Sodium channels lock themselves', 'The sodium pump speeds up', 'Potassium enters the cell', 'Calcium channels open'], a: 'Sodium channels lock themselves', w: 'Inactivation of sodium channels stops the rise; potassium leaving brings the voltage down. The pump is far too slow to matter within one spike.'}},
   {h: 'The refractory period', v: {hh: 2, cap: ''}, p: `Just after a spike the sodium channels are locked and nothing can fire them: the **absolute** refractory period, 1 to 2 ms. Then a stronger push can: the **relative** refractory period.

Two results follow. The spike travels in one direction only, because the patch behind it is locked. And the firing rate has a ceiling.`},
   {h: 'What drugs and disease do to channels', v: {hh: 4, cap: ''}, p: `| Change | Example | Effect |
| Block sodium channels | Lidocaine, tetrodotoxin | No spike: numbness |
| Hold sodium channels locked | Phenytoin, carbamazepine, lamotrigine | Fast firing stops, normal firing continues |
| Block potassium channels | Fampridine | Longer spike; helps some people with MS walk |
| Raise potassium outside | Kidney failure | Cell cannot reset: weakness, dangerous heart rhythm |

! Antiseizure sodium channel blockers bind best to channels that are locked. A seizing neuron fires so fast that many channels are locked, so the drug picks out the neurons that need it.`, tool: {n: 'Try it: fire a neuron', d: 'Lower the working sodium channels until the spike fails. Then strip the myelin in the fibre race.', h: 'anat.html#phys'}}],
  k: ['Rest is negative because potassium leaks out.', 'Sodium in makes the spike; potassium out ends it.', 'Refractory sodium channels give one-way travel and a speed limit.', 'Pump failure in ischaemia causes the cell swelling seen on diffusion MRI.'],
  x: [{q: 'A stronger stimulus to a neuron produces', o: ['More spikes per second', 'Taller spikes', 'Longer spikes', 'Faster conduction'], a: 'More spikes per second', w: 'The spike is all or nothing. Strength is coded by rate and by how many neurons fire.'}, {q: 'Which ion movement causes the falling phase?', o: ['Potassium leaving', 'Potassium entering', 'Sodium entering', 'Chloride leaving'], a: 'Potassium leaving', w: 'Positive charge leaves, so the inside becomes negative again.'}, {q: 'Within minutes of a stroke, neurons swell because', o: ['The sodium-potassium pump fails', 'The blood-brain barrier opens', 'Myelin breaks down', 'Potassium channels are blocked'], a: 'The sodium-potassium pump fails', w: 'No ATP, no pump: sodium and water enter. This cytotoxic oedema restricts water diffusion on MRI.'}, {q: 'Carbamazepine works mainly by', o: ['Keeping sodium channels locked', 'Opening chloride channels', 'Blocking the sodium pump', 'Blocking acetylcholine'], a: 'Keeping sodium channels locked', w: 'It stabilises the inactive state, which hits neurons that fire very fast.'}],
  r: [['OpenStax: the action potential', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential'], ['PhET: Neuron simulation', 'https://phet.colorado.edu/en/simulations/neuron']]},
 {t: 'Conduction and synapses', m: 13, g: ['Explain how myelin speeds conduction and what demyelination does', 'Follow a synapse from spike to spike', 'Link the main transmitters to diseases and drugs'],
  s: [
   {h: 'Myelin makes the signal jump', v: {f: 'os-myelin', cap: 'Myelin forms by wrapping. The lower image is a real electron micrograph.'}, p: `In a bare axon every patch of membrane must fire in turn, so conduction is slow. Myelin insulates the axon, and sodium channels crowd into the gaps, the **nodes of Ranvier**. The current jumps from node to node: **saltatory conduction**.

| Fibre | Carries | Speed |
| A-alpha | Muscle power, muscle position | About 100 m/s |
| A-beta | Touch, vibration | About 50 m/s |
| A-delta | Sharp pain, cold | About 15 m/s |
| C, no myelin | Dull pain, heat | About 1 m/s |

! Hit your toe and you feel the contact first, then a sharp pain, then a slow burn. You are timing three fibre types.`},
   {h: 'When myelin is lost', v: {hh: 5, cap: ''}, p: `Current leaks out where myelin is missing. First the signal **slows**, then it **fails** (conduction block). The axon may still be alive, so function can come back.

Heat makes it worse: warm channels close faster and a borderline signal fails. In MS this is **Uhthoff phenomenon**, when vision or strength fades in a hot bath and returns on cooling.

Slowing is what nerve conduction studies and visual evoked potentials measure.`, q: {q: 'After a hot shower a woman with MS sees poorly for 20 minutes, then recovers. What happened?', o: ['Heat blocked conduction in demyelinated fibres', 'A new plaque formed', 'Her optic nerve lost its blood supply', 'She had a seizure'], a: 'Heat blocked conduction in demyelinated fibres', w: 'This is Uhthoff phenomenon. It is not a relapse, because it is brief and tied to heat.'}},
   {h: 'The chemical synapse', v: {f: 'os-syn', cap: 'One spike in, a puff of transmitter out.'}, p: `1. The spike reaches the terminal.
2. **Calcium** channels open and calcium enters.
3. Vesicles fuse and release transmitter.
4. Transmitter binds receptors on the next cell.
5. It is cleared by reuptake or enzymes.

Magnesium competes with calcium at step 2. Botulinum toxin stops step 3. Many drugs act on step 5.`},
   {h: 'Two kinds of receptor', v: {f: 'os-rec', cap: 'Top: the receptor is itself a channel. Bottom: the receptor works through a second messenger.'}, p: `**Ionotropic** receptors are channels: they act within milliseconds. **Metabotropic** receptors use G proteins: slower, longer, and they can change how the cell behaves.

Glutamate and GABA each have both types. The nicotinic acetylcholine receptor on muscle is ionotropic; the muscarinic one on the heart is metabotropic.`},
   {h: 'Adding it up', v: {f: 'os-psp', cap: 'Excitatory and inhibitory inputs sum at the axon hillock.'}, p: `An **excitatory** input nudges the voltage up; an **inhibitory** one holds it down. The axon hillock adds thousands of them, across space and time.

| Transmitter | Main effect | Clinical link |
| Glutamate | Excites | Excess kills neurons in stroke and prolonged seizures |
| GABA | Inhibits (brain) | Benzodiazepines and barbiturates strengthen it |
| Glycine | Inhibits (cord) | Tetanus and strychnine remove it: spasms |
| Dopamine | Tunes movement and reward | Low in the striatum in Parkinson disease |
| Acetylcholine | Muscle, memory, autonomic | Myasthenia, Alzheimer disease |
| Serotonin, noradrenaline | Mood, arousal, pain | Antidepressants |`}],
  k: ['Myelin gives speed; its loss gives slowing, then block.', 'Calcium entry releases transmitter.', 'Glutamate excites; GABA and glycine inhibit.', 'A seizure is excitation that has escaped inhibition.'],
  x: [{q: 'Which ion triggers vesicle release?', o: ['Calcium', 'Sodium', 'Potassium', 'Chloride'], a: 'Calcium', w: 'Calcium entering the terminal makes vesicles fuse with the membrane.'}, {q: 'Benzodiazepines stop seizures by', o: ['Strengthening GABA', 'Blocking glutamate release', 'Blocking sodium channels', 'Opening calcium channels'], a: 'Strengthening GABA', w: 'They make the GABA-A chloride channel open more often.'}, {q: 'Tetanus toxin causes spasms because it blocks', o: ['Inhibitory transmitter release in the cord', 'Acetylcholine release at muscle', 'Sodium channels in nerve', 'Glutamate receptors'], a: 'Inhibitory transmitter release in the cord', w: 'Without glycine and GABA, motor neurons fire unchecked. Botulinum toxin does the opposite: flaccid weakness.'}, {q: 'Where are sodium channels concentrated in a myelinated axon?', o: ['Nodes of Ranvier', 'Under the myelin', 'Along its whole length evenly', 'Only at the terminal'], a: 'Nodes of Ranvier', w: 'That is why the signal jumps, and why bare stretches between nodes conduct badly.'}],
  r: [['OpenStax: communication between neurons', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons']]},
 {t: 'From nerve to muscle, and the reflex', m: 12, g: ['Follow a signal across the neuromuscular junction', 'Explain why myasthenia tires with use', 'Use the stretch reflex to separate upper from lower motor neuron lesions'],
  s: [
   {h: 'The motor unit', v: {f: 'os-nmj', cap: 'One motor neuron and the muscle fibres it controls.'}, p: `One motor neuron and all its muscle fibres make a **motor unit**. Eye muscles have about 10 fibres per neuron, for precision. The calf has more than a thousand, for force.

Force grows in two ways: recruit more units, then fire them faster.`},
   {h: 'The junction', v: {f: 'os-contract', cap: 'Acetylcholine opens the muscle, calcium pulls the filaments together.'}, p: `1. The spike reaches the terminal; calcium enters.
2. **Acetylcholine** crosses and opens nicotinic receptors.
3. The muscle fires its own spike.
4. Calcium leaves the sarcoplasmic reticulum, binds troponin and lets actin and myosin slide.
5. **Acetylcholinesterase** clears the transmitter.

Each nerve spike releases several times more acetylcholine than needed. This reserve is the **safety margin**.`},
   {h: 'Losing the safety margin', v: {f: 'nmj-mg', cap: 'Myasthenia gravis: antibodies block and remove acetylcholine receptors.'}, p: `| Disease | What fails | With repeated use |
| Myasthenia gravis | Receptors on muscle | Gets weaker |
| Lambert-Eaton | Calcium channels on nerve | Briefly stronger |
| Botulism | Vesicle release | Stays weak |
| Organophosphate poisoning | Acetylcholinesterase | Twitching, then paralysis, plus secretions |

Pyridostigmine blocks acetylcholinesterase, so each packet of transmitter lasts longer.`, q: {q: 'Why does strength fade during the day in myasthenia?', o: ['Each spike releases a little less transmitter and there are too few receptors to spare', 'Nerves lose their myelin with use', 'Muscle fibres die by evening', 'The brain sends fewer signals'], a: 'Each spike releases a little less transmitter and there are too few receptors to spare', w: 'Release falls slightly with every spike in everyone. Healthy people have a reserve; in myasthenia the reserve is gone.'}},
   {h: 'The stretch reflex', v: {f: 'os-cord', cap: 'The reflex enters at the back of the cord and leaves at the front.'}, p: `Tap a tendon and the muscle is stretched. The **muscle spindle** fires, an Ia fibre enters the dorsal root, makes **one synapse** on the anterior horn cell, and the muscle contracts.

| Reflex | Roots |
| Ankle | S1, S2 |
| Knee | L3, L4 |
| Biceps, brachioradialis | C5, C6 |
| Triceps | C7, C8 |

! Count upward from the ankle: 1-2, 3-4, 5-6, 7-8.`},
   {h: 'Upper or lower motor neuron?', v: {path: 'cst'}, p: `The **upper motor neuron** runs from cortex to anterior horn. The **lower motor neuron** runs from anterior horn to muscle. The brain normally damps the reflex, so losing the upper neuron makes it brisk; losing the lower neuron breaks the arc.

| Sign | Upper | Lower |
| Tone | Raised, spastic | Low |
| Reflexes | Brisk, clonus | Reduced or absent |
| Plantar | Up | Down or none |
| Wasting | Late, mild | Early, marked |
| Fasciculations | No | Yes |

In the first days after a stroke or cord injury the limb can be floppy with absent reflexes. This is **spinal shock** or its cerebral equivalent. Spasticity follows over days to weeks.`}],
  k: ['The junction has a safety margin; myasthenia removes it.', 'Reflex roots: S1-2, L3-4, C5-6, C7-8.', 'Brisk reflexes and an upgoing plantar mean the upper motor neuron.', 'Early after a stroke the limb can still be floppy.'],
  x: [{q: 'The ankle jerk tests which root?', o: ['S1', 'L4', 'L5', 'S3'], a: 'S1', w: 'Mainly S1, with some S2.'}, {q: 'Weakness, wasting and fasciculations with absent reflexes point to the', o: ['Lower motor neuron', 'Upper motor neuron', 'Neuromuscular junction', 'Cerebellum'], a: 'Lower motor neuron', w: 'The arc itself is broken and the muscle loses its nerve supply.'}, {q: 'Which junction disease improves briefly after exercise?', o: ['Lambert-Eaton syndrome', 'Myasthenia gravis', 'Botulism', 'Organophosphate poisoning'], a: 'Lambert-Eaton syndrome', w: 'Repeated firing builds up calcium in the terminal and release rises for a short time.'}, {q: 'How many synapses does the knee jerk cross in the cord?', o: ['One', 'Two', 'Three', 'None'], a: 'One', w: 'Ia afferent directly onto the anterior horn cell. That makes it the fastest reflex.'}],
  r: [['OpenStax: muscle fiber contraction and relaxation', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation']]}]},

{n: 'The brain', d: 'Lobes, wiring, deep nuclei and cerebellum.', l: [
 {t: 'Finding your way: axes and parts', m: 10, g: ['Use the direction words correctly in brain and cord', 'Name the main parts of the brain and where they come from', 'Read left and right on a scan'],
  s: [
   {h: 'The axis bends', v: {f: 'os-axis', cap: 'In humans the axis bends about 90 degrees between brainstem and forebrain.'}, p: `In the cord, **dorsal** means back and **ventral** means front. Because we stand upright, the axis bends at the midbrain. In the brain, dorsal means **up** and ventral means **down**.

- **Rostral**: toward the nose. **Caudal**: toward the tail.
- **Medial**: toward the midline. **Lateral**: away from it.
- **Ipsilateral**: same side. **Contralateral**: opposite side.`},
   {h: 'Three planes', v: {img: 'img/home_mri.webp', dark: 1, cap: 'An axial slice from the site\'s MRI atlas, with regions coloured.', src: 'ICBM 2009c template and CerebrA labels (CC0)'}, p: `- **Axial**: horizontal, as if looking up from the feet.
- **Coronal**: like the plane of the face.
- **Sagittal**: side view.

On CT and MRI the picture is shown as if you stand at the foot of the bed. **The patient's left is on your right.**`, q: {q: 'On an axial MRI there is a bright lesion on the left side of your screen. Which side of the brain is it?', o: ['Right', 'Left', 'Cannot be known', 'It depends on the sequence'], a: 'Right', w: 'Radiology convention: you are looking up from the feet, so screen left is the patient\'s right.'}, tool: {n: 'Try it: the brain MRI atlas', d: 'Switch between axial, coronal and sagittal and find the thalamus in all three.', h: 'brain.html#atlas/Thalamus'}},
   {h: 'Where the parts come from', v: {f: 'os-ves', cap: 'Three early swellings become five, then the adult brain.'}, p: `The nervous system starts as a tube. Its front end swells into three vesicles, then five.

| Early vesicle | Becomes |
| Forebrain | Cerebral hemispheres, thalamus, hypothalamus, retina |
| Midbrain | Midbrain |
| Hindbrain | Pons, cerebellum, medulla |

The hollow of the tube becomes the ventricles. If the tube fails to close at the bottom, the result is **spina bifida**; at the top, anencephaly. Folic acid before conception lowers the risk.`},
   {h: 'The adult map', v: {g: 'all'}, p: `- **Cerebrum**: two hemispheres joined by the corpus callosum. Thinking, language, movement, sensation.
- **Diencephalon**: thalamus and hypothalamus, in the middle.
- **Brainstem**: midbrain, pons, medulla. Cranial nerves, breathing, waking, and all the tracts passing through.
- **Cerebellum**: coordination.
- **Spinal cord**: 31 pairs of nerves.

Turn the model and find each one.`}],
  k: ['In the cord dorsal is back; in the brain dorsal is up.', 'On scans the patient\'s left is on your right.', 'Forebrain, midbrain, hindbrain: the tube becomes the brain, its hollow the ventricles.'],
  x: [{q: 'Ipsilateral means', o: ['Same side', 'Opposite side', 'Both sides', 'Toward the midline'], a: 'Same side', w: 'Contralateral is the opposite side.'}, {q: 'The retina develops from the', o: ['Forebrain', 'Midbrain', 'Hindbrain', 'Skin'], a: 'Forebrain', w: 'It is an outgrowth of the brain, which is why the optic nerve is a central tract.'}, {q: 'Failure of the lower neural tube to close causes', o: ['Spina bifida', 'Anencephaly', 'Hydrocephalus', 'Microcephaly'], a: 'Spina bifida', w: 'Failure at the upper end causes anencephaly.'}],
  r: [['OpenStax: the embryologic perspective', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-1-the-embryologic-perspective']]},
 {t: 'The cerebral cortex', m: 15, g: ['Point to the key areas of each lobe', 'Predict the deficit from a cortical lesion', 'Explain the signs that say "this is cortex"'],
  s: [
   {h: 'Four lobes and two landmarks', v: {f: 'os-lobes', cap: 'The central sulcus and the lateral sulcus are the landmarks.'}, p: `The **central sulcus** separates frontal from parietal. The **lateral (Sylvian) sulcus** separates temporal from the lobes above it.

In front of the central sulcus is movement; behind it is sensation.

In almost all right-handers and most left-handers, language lives in the **left** hemisphere. The left is then called dominant.`},
   {h: 'Frontal lobe: act', v: {ctx: ['Precentral', 'Pars Opercularis', 'Pars Triangularis', 'Caudal Middle Frontal'], c: '#ff6f61', side: 'L'}, p: `- **Primary motor cortex** (precentral gyrus): movement of the opposite body.
- **Frontal eye field**: pushes the eyes to the opposite side.
- **Broca area** (left inferior frontal): producing speech.
- **Prefrontal cortex**: planning, judgement, inhibition.
- **Medial frontal**: drive, bladder control.

! In a large hemispheric stroke the eyes look **toward the lesion**, because the healthy frontal eye field pushes unopposed. In a seizure the irritated field pushes them **away**.`},
   {h: 'The body map', v: {f: 'os-homun', cap: 'The sensory strip. The motor strip in front of it follows the same order.'}, p: `The body is laid out upside down along the central sulcus: **leg** on the inner surface, then trunk, **arm** and **hand** on the outer surface, **face** lowest.

Space goes to precision, not size. The hand and lips take the most.

This map meets the arteries. The anterior cerebral artery feeds the leg area; the middle cerebral artery feeds the arm and face.`, q: {q: 'A stroke causes weakness of the leg far more than the arm and face. Which artery?', o: ['Anterior cerebral', 'Middle cerebral', 'Posterior cerebral', 'Basilar'], a: 'Anterior cerebral', w: 'The leg area lies on the medial surface, supplied by the anterior cerebral artery.'}},
   {h: 'Parietal lobe: feel and locate', v: {ctx: ['Postcentral', 'Superior Parietal', 'Inferior Parietal', 'Supramarginal'], c: '#4fb0ff'}, p: `- **Primary sensory cortex** (postcentral gyrus): opposite body.
- **Right parietal**: attention to space. Damage causes **neglect** of the left side.
- **Left parietal**: calculation, writing, skilled actions. Damage causes apraxia and Gerstmann syndrome.

Cortical sensory loss is special. Light touch may be felt, but the patient cannot tell what a coin is by feel (**astereognosis**) or read a number drawn on the palm (**agraphaesthesia**).`},
   {h: 'Temporal and occipital lobes', v: {ctx: ['Superior Temporal', 'Transverse Temporal', 'Pericalcarine', 'Cuneus', 'Lingual'], c: '#45d199', side: 'L'}, p: `- **Heschl gyrus**: hearing. Both sides hear both ears, so one lesion does not cause deafness.
- **Wernicke area** (left superior temporal, posterior part): understanding language.
- **Medial temporal**: memory and emotion.
- **Meyer loop** inside the temporal lobe: the upper visual field.
- **Occipital lobe**: vision of the opposite half of the world.`},
   {h: 'Aphasia in one table', v: {f: 'os-lang', cap: 'Broca and Wernicke areas joined by the arcuate fasciculus.'}, p: `Ask the patient to talk, to follow a command, and to repeat a sentence.

| Type | Speech | Understands | Repeats | Lesion |
| Broca | Halting | Mostly | No | Inferior frontal |
| Wernicke | Fluent nonsense | No | No | Posterior superior temporal |
| Conduction | Fluent, errors | Yes | No | Arcuate fasciculus |
| Global | Almost none | No | No | Whole left MCA area |
| Transcortical motor | Halting | Mostly | **Yes** | In front of Broca area, ACA border |

Aphasia is a disorder of language. **Dysarthria** is a disorder of the speech muscles: the words are right, the sound is slurred.`, d: `**Signs that a lesion is in the cortex, not deeper:** aphasia, neglect, gaze deviation, visual field loss with weakness, cortical sensory loss, apraxia, and seizures. A deep lesion such as a capsular lacune gives dense weakness with none of these.`, tool: {n: 'Try it: name the regions on MRI', d: 'Run the "Find it" quiz. Get five regions right, including Pars Opercularis.', h: 'brain.html#atlas'}}],
  k: ['Front of the central sulcus moves; behind it feels.', 'Leg medial (ACA), arm and face lateral (MCA).', 'Left hemisphere lesion: aphasia. Right: neglect.', 'Repetition is lost in Broca, Wernicke, conduction and global aphasia; spared in transcortical types.'],
  x: [{q: 'Fluent speech without meaning, and the patient cannot follow commands. Which area?', o: ['Left posterior superior temporal', 'Left inferior frontal', 'Right parietal', 'Left occipital'], a: 'Left posterior superior temporal', w: 'Wernicke aphasia.'}, {q: 'A patient ignores food on the left half of the plate. Where is the lesion?', o: ['Right parietal lobe', 'Left parietal lobe', 'Right occipital lobe', 'Left frontal lobe'], a: 'Right parietal lobe', w: 'Neglect is an attention problem and is most often from the right parietal lobe.'}, {q: 'Eyes are deviated to the right with left-sided weakness. The stroke is in the', o: ['Right hemisphere', 'Left hemisphere', 'Right pons', 'Cerebellum'], a: 'Right hemisphere', w: 'The eyes look toward a hemispheric lesion and away from the weak side.'}, {q: 'A coin in the hand is felt but not recognised. This is', o: ['Astereognosis', 'Apraxia', 'Neglect', 'Dysaesthesia'], a: 'Astereognosis', w: 'Primary sensation is intact, so the problem is in the parietal cortex.'}],
  r: [['OpenStax: the central nervous system', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system'], ['OpenStax: central processing', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing']]},
 {t: 'White matter and the internal capsule', m: 10, g: ['Sort fibres into three families', 'Explain why a tiny capsular stroke causes dense weakness', 'Recognise a disconnection syndrome'],
  s: [
   {h: 'Three families of fibres', v: {g: 'white'}, p: `- **Association** fibres join areas within one hemisphere. Example: the arcuate fasciculus for language.
- **Commissural** fibres join the two hemispheres. The **corpus callosum** is the largest.
- **Projection** fibres run up and down between cortex and everything below.

These bundles come from diffusion MRI of 1,065 people. Tap them in the 3D map to isolate one.`},
   {h: 'The internal capsule', v: {path: 'cst', i: 1}, p: `Projection fibres fan out from the cortex as the **corona radiata**, then squeeze between thalamus and lentiform nucleus. This bottleneck is the **internal capsule**. On an axial slice it is a V pointing inward.

| Part | Carries |
| Anterior limb | Frontal lobe to thalamus and pons |
| Genu | Corticobulbar fibres: face, tongue, throat |
| Posterior limb | Corticospinal fibres, then sensory fibres to cortex |
| Behind the lentiform | Optic and auditory radiations |`},
   {h: 'Small lesion, big deficit', v: {f: 'dwi-adc-flair', cap: 'A small deep infarct: bright on diffusion (A), dark on ADC (B), not yet visible on FLAIR (C).'}, p: `On the cortex the motor strip is spread over many centimetres. In the capsule the same fibres pass through about one centimetre. A **lacune** of a few millimetres can paralyse face, arm and leg equally.

Because no cortex is damaged there is **no aphasia, neglect or field loss**. That contrast is the most useful rule in stroke localisation.`, q: {q: 'Face, arm and leg are equally weak on the right. Language, vision and sensation are normal. Where is the lesion?', o: ['Left internal capsule', 'Left motor cortex', 'Left occipital lobe', 'Right medulla'], a: 'Left internal capsule', w: 'Pure motor hemiparesis. A cortical lesion large enough to hit face, arm and leg would also cause cortical signs.'}},
   {h: 'Disconnection', v: {g: 'white'}, p: `Sometimes the areas are healthy but the wire between them is cut.

- **Alexia without agraphia**: a left posterior cerebral stroke damages the left visual cortex and the back of the corpus callosum. The right side still sees words but cannot send them to the left language area. The patient can write a sentence and cannot read it back.
- **Split brain**: after surgery to divide the callosum for severe epilepsy, an object felt in the left hand cannot be named.
- **Internuclear ophthalmoplegia**: the cable between two eye nuclei is cut.`}],
  k: ['Association within, commissural across, projection up and down.', 'Posterior limb of the capsule: motor fibres packed tight.', 'Equal face, arm and leg weakness with no cortical signs means a deep lesion.'],
  x: [{q: 'The genu of the internal capsule carries fibres to the', o: ['Face, tongue and throat', 'Leg', 'Visual cortex', 'Cerebellum'], a: 'Face, tongue and throat', w: 'Corticobulbar fibres. A genu lacune can cause dysarthria and facial weakness.'}, {q: 'The corpus callosum is made of', o: ['Commissural fibres', 'Association fibres', 'Projection fibres', 'Grey matter'], a: 'Commissural fibres', w: 'It joins the two hemispheres.'}, {q: 'A patient writes normally but cannot read what she wrote. She has a right field loss. The artery is the', o: ['Left posterior cerebral', 'Left middle cerebral', 'Right posterior cerebral', 'Anterior cerebral'], a: 'Left posterior cerebral', w: 'Alexia without agraphia: left occipital cortex plus the splenium of the corpus callosum.'}]},
 {t: 'Basal ganglia and movement', m: 11, g: ['Name the nuclei and find them on a slice', 'Explain direct and indirect pathways in one sentence each', 'Match a movement disorder to a nucleus'],
  s: [
   {h: 'The nuclei', v: {g: 'deep'}, p: `- **Caudate** and **putamen** together are the **striatum**: the input.
- **Globus pallidus**, inner and outer parts: the output.
- **Subthalamic nucleus**: below the thalamus.
- **Substantia nigra**: in the midbrain, makes dopamine.

Putamen and pallidum side by side look like a lens, so together they are the **lentiform nucleus**.`},
   {h: 'On a coronal slice', v: {f: 'os-bg', cap: 'Caudate beside the ventricle; putamen and pallidum further out; the internal capsule runs between them.'}, p: `Start at the lateral ventricle. Next to it is the **caudate**. Then comes white matter, the **internal capsule**. Then pallidum, then putamen, then insula.

Deep arteries (lenticulostriate) enter here from below. High blood pressure damages them, so the putamen is the commonest site of a hypertensive brain haemorrhage.`},
   {h: 'Go and stop', v: {f: 'os-bgc', cap: 'Direct pathway on the left, indirect pathway on the right.'}, p: `The basal ganglia do not start movements. They choose which one the cortex may release. At rest the output nuclei **hold the thalamus down**.

- **Direct pathway**: striatum silences the output, the thalamus is freed. **Go.**
- **Indirect pathway**: through the outer pallidum and subthalamic nucleus, it strengthens the output. **Stop.**

**Dopamine** favours go: it drives the direct path (D1) and quietens the indirect path (D2).`, q: {q: 'Dopamine is lost in Parkinson disease. The result is', o: ['Too much stop: slow, small movement', 'Too much go: flinging movements', 'Loss of coordination', 'Loss of strength'], a: 'Too much stop: slow, small movement', w: 'Without dopamine the direct path weakens and the indirect path dominates, so the thalamus stays held down: bradykinesia.'}},
   {h: 'Which nucleus, which disorder', v: {bs: [5, ['SNC', 'R', 'cp']]}, p: `| Structure | Disorder |
| Substantia nigra | Parkinson disease: slowness, rigidity, rest tremor |
| Caudate | Huntington disease: chorea, behaviour change, dementia |
| Subthalamic nucleus | Hemiballismus: flinging of the opposite limbs |
| Putamen, pallidum | Dystonia; Wilson disease; carbon monoxide injury |

In the slice, the substantia nigra lies just behind the cerebral peduncle. In Parkinson disease this band loses its dark pigment.

! Basal ganglia tremor is present at **rest**. Cerebellar tremor appears on **action** and grows near the target.`}],
  k: ['Striatum in, pallidum out, thalamus held or freed.', 'Dopamine helps movement start.', 'Parkinson: too much stop. Huntington and hemiballismus: too much go.', 'Rest tremor: basal ganglia. Intention tremor: cerebellum.'],
  x: [{q: 'Sudden flinging movements of the left arm. The lesion is in the right', o: ['Subthalamic nucleus', 'Substantia nigra', 'Caudate', 'Cerebellum'], a: 'Subthalamic nucleus', w: 'Hemiballismus, usually from a small stroke on the opposite side.'}, {q: 'The commonest site of hypertensive brain haemorrhage is the', o: ['Putamen', 'Occipital lobe', 'Medulla', 'Hippocampus'], a: 'Putamen', w: 'Fed by thin lenticulostriate arteries that take the full pressure of the middle cerebral artery.'}, {q: 'What separates the caudate and thalamus from the lentiform nucleus?', o: ['Internal capsule', 'External capsule', 'Corpus callosum', 'Fornix'], a: 'Internal capsule', w: 'It runs between them, which is why deep strokes often cause weakness.'}]},
 {t: 'Thalamus, hypothalamus and limbic system', m: 12, g: ['Use the thalamus as a relay map', 'List what the hypothalamus controls', 'Separate memory failure from attention failure'],
  s: [
   {h: 'Thalamus: the relay', v: {f: 'os-dien', cap: 'Thalamus above, hypothalamus and pituitary below.'}, p: `Every sense except smell passes through the thalamus on its way to the cortex.

| Nucleus | Relays |
| VPL | Body sensation |
| VPM | Face sensation |
| LGN | Vision |
| MGN | Hearing |
| VL, VA | Movement loops from cerebellum and basal ganglia |
| Medial and intralaminar | Alertness, memory |

Memory aids: VP**M** for the **m**outh and face; **L**GN for **l**ight; **M**GN for **m**usic.`},
   {h: 'When the thalamus fails', v: {path: 'dcml', i: 7}, p: `- **Pure sensory stroke**: numbness of the opposite face, arm and leg.
- **Thalamic pain**: burning weeks to months later, triggered by light touch.
- **Both medial thalami** (artery of Percheron): sudden deep sleepiness, amnesia and vertical gaze palsy. It is easily mistaken for intoxication.`, q: {q: 'Numbness of the whole left side, face included, with normal strength. Where is the lesion?', o: ['Right ventral posterior thalamus', 'Left thalamus', 'Right motor cortex', 'Left medulla'], a: 'Right ventral posterior thalamus', w: 'VPL and VPM lie side by side, so one lacune takes face, arm and leg.'}},
   {h: 'Hypothalamus: keep the body steady', v: {f: 'os-dien', cap: 'The hypothalamus sits just above the pituitary and the optic chiasm.'}, p: `It is the size of an almond and controls:

- **Hormones**, through the pituitary.
- **Temperature, hunger, thirst.**
- **Autonomic output**: the start of the sympathetic pathway.
- **Body clock**: the suprachiasmatic nucleus gets light signals directly from the retina.
- **Wakefulness**: orexin neurons. Their loss causes **narcolepsy**.

! A pituitary tumour grows upward into the chiasm. The clue is loss of the **outer halves** of both visual fields.`},
   {h: 'Limbic system and memory', v: {f: 'os-limbic', cap: 'Hippocampus, amygdala and cingulate gyrus form a ring around the thalamus.'}, p: `- **Hippocampus**: turns experience into new memory.
- **Amygdala**: fear and emotional weight.
- **Cingulate**: motivation, pain, attention.

Damage to **both** hippocampi stops new memories forming; old ones survive. Causes: herpes simplex encephalitis, low oxygen, Alzheimer disease, and bilateral posterior cerebral strokes.

**Wernicke encephalopathy** (confusion, eye movement problems, ataxia) damages the mammillary bodies and medial thalamus when thiamine runs out. Give thiamine **with or before** glucose.`, d: `**Memory or attention?** Ask for the months backwards first. If attention fails, a memory test tells you nothing: think delirium. If attention is good but three words are gone after five minutes, think hippocampus.`}],
  k: ['VPM face, VPL body, LGN light, MGN music.', 'Hypothalamus: hormones, temperature, hunger, clock, sleep.', 'Both hippocampi are needed to lose new memory completely.', 'Thiamine before or with glucose.'],
  x: [{q: 'Which sense reaches the cortex without a thalamic relay?', o: ['Smell', 'Taste', 'Vision', 'Hearing'], a: 'Smell', w: 'Olfactory fibres go straight to the medial temporal cortex.'}, {q: 'Loss of the outer half of both visual fields suggests a lesion at the', o: ['Optic chiasm', 'Optic nerve', 'Occipital lobe', 'Optic tract'], a: 'Optic chiasm', w: 'Bitemporal hemianopia, classically from a pituitary tumour.'}, {q: 'A malnourished man is confused with nystagmus and an unsteady gait. Give first', o: ['Thiamine', 'Glucose alone', 'Phenytoin', 'Haloperidol'], a: 'Thiamine', w: 'Wernicke encephalopathy. Glucose without thiamine can make it worse.'}, {q: 'Loss of orexin neurons causes', o: ['Narcolepsy', 'Insomnia', 'Diabetes insipidus', 'Amnesia'], a: 'Narcolepsy', w: 'Orexin keeps the waking state stable. Without it, sleep breaks into the day.'}]},
 {t: 'The cerebellum', m: 10, g: ['Explain why cerebellar signs are on the same side', 'Match signs to vermis or hemisphere', 'Name the three peduncles and what they carry'],
  s: [
   {h: 'What it does', v: {g: 'cereb'}, p: `The cerebellum compares the movement you **planned** with the movement that is **happening**, and corrects the error. It does not make you strong. It makes you accurate.

It holds more than half of the brain's neurons in about a tenth of its volume.`},
   {h: 'Middle and sides', v: {f: 'os-cblreg', cap: 'Vermis and flocculonodular lobe in the middle; hemispheres at the sides.'}, p: `| Part | Controls | If damaged |
| Vermis | Trunk and gait | Wide-based walk; cannot sit steadily |
| Hemisphere | Limbs, same side | Overshoot, intention tremor |
| Flocculonodular lobe | Balance and eyes | Nystagmus, unsteadiness |

! Always make the patient sit up and walk. A midline cerebellar lesion can give a normal finger-nose test and a patient who cannot stand.`, q: {q: 'Finger-nose testing is normal but the patient falls when walking. Which part?', o: ['Vermis', 'Right hemisphere', 'Left hemisphere', 'Middle peduncle'], a: 'Vermis', w: 'The midline controls trunk and gait. This is common in alcohol-related degeneration.'}},
   {h: 'Three cables', v: {f: 'os-ped', cap: 'Superior, middle and inferior cerebellar peduncles.'}, p: `- **Superior**: mostly **output**, to the red nucleus and thalamus.
- **Middle**: **input** from the opposite cortex through the pons. It is the largest.
- **Inferior**: **input** from the cord and vestibular nuclei.`},
   {h: 'Why the signs are on the same side', v: {path: 'dent'}, p: `Output from the right cerebellum **crosses** in the midbrain to reach the left thalamus and left motor cortex. The motor cortex then **crosses back** in the medulla to move the right side. Two crossings cancel out.

So a **right** cerebellar lesion gives **right** limb ataxia.

The bedside signs: nystagmus, slurred scanning speech, dysmetria, dysdiadochokinesia, intention tremor, wide gait.`, tool: {n: 'Try it: follow the output', d: 'Step through the dentate pathway and find the slice where it crosses.', h: 'anat.html#paths/dent'}}],
  k: ['Accuracy, not strength.', 'Hemisphere: same-side limbs. Vermis: trunk and gait.', 'Two crossings make the signs ipsilateral.', 'Test sitting and walking, or you will miss midline lesions.'],
  x: [{q: 'Left-sided intention tremor points to the', o: ['Left cerebellar hemisphere', 'Right cerebellar hemisphere', 'Left motor cortex', 'Vermis'], a: 'Left cerebellar hemisphere', w: 'Cerebellar signs are ipsilateral.'}, {q: 'The main output cable of the cerebellum is the', o: ['Superior peduncle', 'Middle peduncle', 'Inferior peduncle', 'Medial lemniscus'], a: 'Superior peduncle', w: 'It carries fibres from the dentate nucleus to the opposite thalamus.'}, {q: 'Ataxia that becomes much worse with the eyes closed suggests', o: ['Dorsal column loss', 'Cerebellar disease', 'Basal ganglia disease', 'Weakness'], a: 'Dorsal column loss', w: 'Sensory ataxia is helped by vision. Cerebellar ataxia is there with the eyes open too.'}]}]},

{n: 'Protection and blood supply', d: 'Meninges, CSF, arteries and veins.', l: [
 {t: 'Meninges, ventricles and CSF', m: 12, g: ['Place each type of bleed between the right layers', 'Follow CSF from where it is made to where it is absorbed', 'Say when a lumbar puncture is unsafe'],
  s: [
   {h: 'Three layers', v: {f: 'os-men', cap: 'Dura, arachnoid and pia, with veins crossing to the sagittal sinus.'}, p: `From outside in: **dura** (tough), **arachnoid** (thin), **pia** (stuck to the brain). CSF fills the space between arachnoid and pia. The arteries of the brain run in that space.

| Bleed | Vessel | Shape on CT |
| Extradural | Middle meningeal artery | Lens, stops at sutures |
| Subdural | Bridging veins | Crescent, crosses sutures |
| Subarachnoid | Aneurysm | Blood in cisterns and sulci |
| Intracerebral | Small deep artery | Inside the brain |`},
   {h: 'Pain and stiffness', v: {f: 'sah', cap: 'Real CT: bright blood in front of the brainstem and in the ventricles after an aneurysm burst.'}, p: `The brain feels no pain. The dura and large vessels do, through the trigeminal nerve and upper cervical roots. That is where headache comes from.

Blood or infection in the subarachnoid space irritates the meninges: headache, neck stiffness, photophobia.

! A sudden headache that peaks within a minute is a subarachnoid haemorrhage until proved otherwise.`, q: {q: 'After a head injury a man wakes, talks, then falls into a coma two hours later. CT shows a lens-shaped collection. Which vessel?', o: ['Middle meningeal artery', 'Bridging vein', 'Middle cerebral artery', 'Sagittal sinus'], a: 'Middle meningeal artery', w: 'Extradural haematoma with a lucid interval. It needs surgery at once.'}},
   {h: 'The path of CSF', v: {f: 'os-csf', cap: 'Made in the ventricles, absorbed into the venous sinuses.'}, p: `**Choroid plexus** makes about 500 mL a day. Only about 150 mL is present at once, so it turns over 3 to 4 times daily.

1. Lateral ventricles
2. Interventricular foramina
3. Third ventricle
4. Cerebral aqueduct, the narrowest point
5. Fourth ventricle
6. Out through the median and two lateral apertures
7. Around the brain and cord, then into the sinuses through the **arachnoid granulations**`},
   {h: 'When it blocks', v: {g: 'vent'}, p: `| Type | Block | Example |
| Obstructive | Inside the ventricles | Aqueduct stenosis, tumour, cerebellar stroke |
| Communicating | At absorption | After meningitis or subarachnoid bleeding |
| Normal pressure | Slow, in older adults | Gait, bladder, memory: "wet, wobbly, wacky" |

Everything **above** the block swells. In an aqueduct block the lateral and third ventricles are large and the fourth is normal.`},
   {h: 'Lumbar puncture: the safe way', v: {f: 'os-csf', cap: 'The needle samples the space below the end of the cord.'}, p: `The cord ends at about **L1 to L2**. The needle goes in at **L3/4 or L4/5**, among the roots.

Do not do it before imaging if there is a mass effect risk: focal signs, reduced consciousness, papilloedema, new seizure, or severe immune suppression. Lowering pressure below a mass can pull the brain down (herniation). In suspected bacterial meningitis, do not wait for the scan to give antibiotics.

| | Normal | Bacterial | Viral |
| White cells per µL | Under 5 | Hundreds to thousands, neutrophils | Tens to hundreds, lymphocytes |
| Protein | 0.15 to 0.45 g/L | High | Normal or slightly high |
| Glucose | Over 60% of blood | Low | Normal |`}],
  k: ['Extradural: artery, lens. Subdural: vein, crescent. Subarachnoid: aneurysm, cisterns.', 'CSF: lateral, third, aqueduct, fourth, out, sinuses.', 'Swelling is above the block.', 'Lumbar puncture below L2; image first if there are focal signs or reduced consciousness.'],
  x: [{q: 'An older man on warfarin becomes slowly confused after a minor fall. CT shows a crescent. This is', o: ['Subdural haematoma', 'Extradural haematoma', 'Subarachnoid haemorrhage', 'Hydrocephalus'], a: 'Subdural haematoma', w: 'Bridging veins stretch as the brain shrinks with age and tear easily.'}, {q: 'Large lateral and third ventricles with a normal fourth. Where is the block?', o: ['Cerebral aqueduct', 'Lateral aperture', 'Arachnoid granulations', 'Interventricular foramen'], a: 'Cerebral aqueduct', w: 'Everything above the block is enlarged.'}, {q: 'In an adult the spinal cord ends at about', o: ['L1 to L2', 'T10', 'L4', 'S2'], a: 'L1 to L2', w: 'So a needle at L3/4 or L4/5 meets roots, not cord.'}, {q: 'CSF with 900 neutrophils, high protein and low glucose means', o: ['Bacterial meningitis', 'Viral meningitis', 'Multiple sclerosis', 'Guillain-Barré syndrome'], a: 'Bacterial meningitis', w: 'Low glucose with neutrophils is the bacterial pattern.'}],
  r: [['OpenStax: circulation and the central nervous system', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-3-circulation-and-the-central-nervous-system']]},
 {t: 'Arteries, veins and territories', m: 13, g: ['Draw the circle of Willis from memory', 'Match each main artery to its area', 'Explain collaterals and watershed zones'],
  s: [
   {h: 'Four arteries in, one ring', v: {f: 'os-willis', cap: 'The circle of Willis, seen from below.'}, p: `Two **internal carotids** feed the front. Two **vertebrals** join to form the **basilar** and feed the back.

- Carotid gives **ophthalmic**, **anterior choroidal**, then splits into **ACA** and **MCA**.
- Basilar gives **AICA**, pontine branches, **SCA**, then splits into two **PCAs**.
- Vertebral gives **PICA** and the **anterior spinal artery**.

Communicating arteries close the ring. If one carotid blocks slowly, the ring can cover for it. The full textbook ring is present in only a minority of people.`},
   {h: 'Territories on the surface', v: {img: 'img/gray517.png', cap: 'Outer surface: blue anterior, pink middle, yellow posterior cerebral.', src: 'Gray\'s Anatomy (1918), Fig. 517. Public domain'}, p: `| Artery | Area | If blocked |
| ACA | Medial frontal and parietal | Opposite leg weakness, loss of drive |
| MCA | Outer surface | Opposite face and arm weakness; aphasia (left) or neglect (right) |
| PCA | Occipital, inner temporal, thalamus | Opposite visual field loss |`, tool: {n: 'Try it: tap a territory', d: 'Open the brain map, tap each colour and press "Simulate a stroke".', h: 'stroke.html#map'}},
   {h: 'The inner surface', v: {img: 'img/gray518.png', cap: 'Inner surface: the anterior cerebral takes most of it, the posterior cerebral takes the back.', src: 'Gray\'s Anatomy (1918), Fig. 518. Public domain'}, p: `The leg area is on this surface, so it belongs to the ACA.

The calcarine sulcus, home of the primary visual cortex, belongs to the PCA. Its tip, the area for central vision, often has a second supply from the MCA. This may be why central vision can survive a PCA stroke (**macular sparing**).`},
   {h: 'Deep perforators', v: {path: 'cst', i: 1}, p: `Thin arteries leave the big ones at right angles and feed the deep structures:

- **Lenticulostriate** (MCA): putamen, internal capsule.
- **Thalamic** branches (PCA).
- **Pontine** branches (basilar).

They have no collaterals. Blocked, they leave a **lacune**, a hole under about 15 mm. Burst, they cause a deep haemorrhage. High blood pressure is behind both.`, q: {q: 'Which vessels have almost no backup supply?', o: ['Deep perforating arteries', 'Surface branches of the MCA', 'The communicating arteries', 'Meningeal arteries'], a: 'Deep perforating arteries', w: 'They are end arteries, so blockage means infarction of a small deep area.'}},
   {h: 'Watershed and flow', v: {f: 'ctp', cap: 'CT perfusion: purple is tissue already lost, green is tissue short of blood.'}, p: `Between two territories lies a **watershed**, the last field to be watered. When blood pressure falls, for example in cardiac arrest or with a tight carotid, it suffers first. The classic result is weakness of the shoulders and hips with stronger hands: the "man in a barrel".

Normal flow is about 50 mL per 100 g each minute. Below about 20, neurons stop working but live for a while (**penumbra**). Below about 10, they die within minutes (**core**).`},
   {h: 'Veins and sinuses', v: {f: 'os-sinus', cap: 'The dural sinuses carry blood to the internal jugular veins.'}, p: `Blood leaves through the **superior sagittal sinus**, the **straight sinus**, the **transverse** and **sigmoid** sinuses, then the **internal jugular vein**.

A clot here (**cerebral venous thrombosis**) causes headache, seizures and haemorrhages that do not fit an arterial territory. Think of it after childbirth, with oral contraceptives, dehydration, infection or cancer.`}],
  k: ['Carotids feed the front, vertebrobasilar the back.', 'ACA leg, MCA face and arm, PCA vision.', 'Perforators are end arteries: lacunes and deep bleeds.', 'A bleed that ignores arterial borders: think of the veins.'],
  x: [{q: 'Which artery supplies the lateral medulla?', o: ['PICA or the vertebral', 'AICA', 'SCA', 'PCA'], a: 'PICA or the vertebral', w: 'Most lateral medullary strokes are in fact from the vertebral artery itself.'}, {q: 'Weak shoulders and hips after a cardiac arrest, hands stronger. This is', o: ['Watershed infarction', 'Lacunar stroke', 'Basilar occlusion', 'Venous thrombosis'], a: 'Watershed infarction', w: 'The ACA-MCA border zone serves the proximal limbs.'}, {q: 'The penumbra is tissue that', o: ['Has stopped working but can be saved', 'Is already dead', 'Has normal flow', 'Has haemorrhaged'], a: 'Has stopped working but can be saved', w: 'It is the target of all acute stroke treatment.'}, {q: 'Two weeks after delivery a woman has headache, a seizure and a haemorrhage crossing territories. Order', o: ['CT or MR venography', 'Carotid ultrasound', 'EEG only', 'Lumbar puncture first'], a: 'CT or MR venography', w: 'Cerebral venous thrombosis. The treatment is anticoagulation, even with some haemorrhage.'}]}]},

{n: 'Brainstem and cranial nerves', d: 'Three levels, twelve nerves.', l: [
 {t: 'Brainstem, level by level', m: 15, g: ['Recognise midbrain, pons and medulla on a slice', 'Use the rule of four', 'Turn a crossed sign into a level and a side'],
  s: [
   {h: 'Three levels', v: {g: 'stem'}, p: `Top to bottom: **midbrain**, **pons**, **medulla**. Front to back, each level has the same plan:

- **Base** (front): motor fibres going down.
- **Tegmentum** (middle): cranial nerve nuclei, sensory tracts, the waking system.
- **Roof** (back): colliculi in the midbrain, cerebellum behind the pons.

Motor nuclei lie near the midline. Sensory nuclei lie to the side.`},
   {h: 'Midbrain', v: {bs: [5, ['cp', 'R', 'SNC', '3N', 'ml', 'SC']]}, p: `How to know it: large **cerebral peduncles** at the front, a small **aqueduct** at the back.

- Cranial nerves **III** and **IV**.
- Red nucleus and substantia nigra.
- Superior colliculus for eye movement, inferior colliculus for hearing.

**Weber syndrome**: third nerve palsy on one side, weakness on the other. The third nerve leaves right through the motor fibres, so one lesion takes both.`},
   {h: 'Pons', v: {bs: [25, ['csp', '6N', '7N', 'ml', 'mcp']]}, p: `How to know it: a **bulging base** full of crossing fibres, and the **fourth ventricle** behind.

- Cranial nerves **V, VI, VII, VIII**.
- Middle cerebellar peduncle at the side.
- The horizontal gaze centre, next to the sixth nucleus.

**Locked-in syndrome**: both sides of the base are destroyed. The patient is awake, cannot move or speak, and can still blink and look up and down.`, q: {q: 'A patient seems unresponsive after a basilar stroke. What must you ask them to do?', o: ['Look up and down, or blink', 'Squeeze your hand', 'Say their name', 'Stick out the tongue'], a: 'Look up and down, or blink', w: 'Vertical gaze and blinking are run from the midbrain, above the lesion. A locked-in patient is fully aware.'}},
   {h: 'Upper medulla', v: {bs: [33, ['py', 'ml', '12N', 'IOPr', 'Sp5', 'Amb', 'icp']]}, p: `How to know it: **pyramids** at the front, wavy **inferior olives** beside them, fourth ventricle open behind.

- Cranial nerves **IX, X, XII**.
- **Medial** strip: pyramid, medial lemniscus, hypoglossal nucleus.
- **Lateral** part: spinal trigeminal nucleus, nucleus ambiguus, spinothalamic tract, sympathetic fibres, inferior cerebellar peduncle.`},
   {h: 'The rule of four', v: {bs: [30, ['py', 'ml', 'mlf']]}, p: `**Four medial structures**, all starting with M:

- **M**otor pathway: weakness, opposite side
- **M**edial lemniscus: vibration and position, opposite side
- **M**edial longitudinal fasciculus: eye that will not turn in
- **M**otor nucleus and nerve: III, IV, VI or XII, same side

**Four lateral (side) structures**, all starting with S:

- **S**pinocerebellar: limb ataxia, same side
- **S**pinothalamic: pain and temperature, opposite body
- **S**ensory nucleus of V: pain and temperature, same side of face
- **S**ympathetic: Horner syndrome, same side

The cranial nerve gives the **level**: III and IV midbrain; V to VIII pons; IX to XII medulla. The four motor nuclei near the midline are those that divide into 12 evenly: 3, 4, 6, 12.`, d: `This rule is from Gates P, "The rule of 4 of the brainstem", Internal Medicine Journal 2005. It covers most brainstem strokes you will meet as a student.`},
   {h: 'Lower medulla: the two crossings', v: {bs: [42, ['pyx', 'py', 'gr', 'cu']]}, p: `Two great crossings happen here, a few millimetres apart:

- **Sensory** (higher): internal arcuate fibres cross and become the medial lemniscus.
- **Motor** (lower): the pyramids cross and become the lateral corticospinal tract.

Above these crossings, body signs are on the **opposite** side. Below them, in the cord, weakness and position loss are on the **same** side.`, tool: {n: 'Try it: ride down the brainstem', d: 'Press Play and watch the medial lemniscus turn from upright to flat. Then press "Quiz me".', h: 'anat.html#stem/33/ml'}}],
  k: ['Peduncles: midbrain. Bulge and fourth ventricle: pons. Pyramids and olives: medulla.', 'Crossed signs (face one side, body the other) mean brainstem.', 'Four medial Ms, four side Ss, and the nerve gives the level.', 'In a "coma" after basilar stroke, test vertical gaze.'],
  x: [{q: 'Right third nerve palsy with left-sided weakness. Where is the lesion?', o: ['Right midbrain', 'Left midbrain', 'Right pons', 'Left medulla'], a: 'Right midbrain', w: 'Weber syndrome: the nerve sign gives the side and level.'}, {q: 'Which is a lateral ("side") structure?', o: ['Sympathetic pathway', 'Medial lemniscus', 'Motor pathway', 'Hypoglossal nucleus'], a: 'Sympathetic pathway', w: 'Lateral lesions give Horner syndrome on the same side.'}, {q: 'The left tongue is weak and the right arm and leg are weak. The lesion is in the', o: ['Left medial medulla', 'Right medial medulla', 'Left lateral medulla', 'Left pons'], a: 'Left medial medulla', w: 'Nerve XII gives the medulla; its near-midline position and the motor pathway say medial.'}, {q: 'Inferior olives are seen on a slice. You are looking at the', o: ['Upper medulla', 'Midbrain', 'Mid pons', 'Spinal cord'], a: 'Upper medulla', w: 'The wavy olive beside the pyramid is the landmark.'}],
  r: [['Gates P. The rule of 4 of the brainstem. Intern Med J 2005', 'https://doi.org/10.1111/j.1445-5994.2004.00732.x']]},
 {t: 'The cranial nerves', m: 15, g: ['Name all twelve and what each does', 'Examine them in a sensible order', 'Localise the common palsies'],
  s: [
   {h: 'All twelve', v: {f: 'os-cn', cap: 'The cranial nerves from below.'}, p: `| Nerve | Main job | Exit level |
| I Olfactory | Smell | Forebrain |
| II Optic | Vision, light reflex in | Forebrain |
| III Oculomotor | Most eye muscles, eyelid, pupil | Midbrain |
| IV Trochlear | Superior oblique | Midbrain, back |
| V Trigeminal | Face sensation, chewing | Pons |
| VI Abducens | Lateral rectus | Pons |
| VII Facial | Face muscles, taste front 2/3 | Pons |
| VIII Vestibulocochlear | Hearing, balance | Pons, medulla |
| IX Glossopharyngeal | Throat sensation, taste back 1/3 | Medulla |
| X Vagus | Palate, voice, gut, heart | Medulla |
| XI Accessory | Trapezius, sternomastoid | Upper cord |
| XII Hypoglossal | Tongue | Medulla |`},
   {h: 'Eyes: III, IV, VI', v: {f: 'os-eom', cap: 'The six muscles that move the eye.'}, p: `**LR6 SO4, all the rest 3**: lateral rectus by VI, superior oblique by IV.

| Palsy | Eye position | Clue |
| III | Down and out, lid droops | Pupil large if compressed |
| IV | Slightly up | Double vision on stairs; head tilts away |
| VI | Turned in | Cannot look outward |

! The pupil fibres run on the **surface** of the third nerve. A posterior communicating **aneurysm** presses them first: painful third nerve palsy with a **large pupil** is an emergency. Diabetes damages the core and usually spares the pupil.`, q: {q: 'Sudden painful ptosis, the eye is down and out, the pupil is large. What next?', o: ['Urgent CT angiography', 'Check glucose and review in a month', 'Start steroids', 'Botulinum toxin'], a: 'Urgent CT angiography', w: 'A posterior communicating artery aneurysm until proved otherwise.'}},
   {h: 'Face: V and VII', v: {path: 'tri'}, p: `**V** feels the face in three zones (ophthalmic, maxillary, mandibular) and moves the jaw. The **corneal reflex** goes in on V and out on VII.

**VII** moves the face. The forehead gets signals from both hemispheres, the lower face only from the opposite one.

| | Forehead | Lesion |
| Upper motor neuron | Spared | Cortex to pons, opposite side |
| Lower motor neuron | Weak too | Nucleus or nerve, same side |

**Bell palsy** is a lower motor neuron facial palsy with no other signs. Start oral prednisolone within 72 hours and protect the eye. Vesicles in the ear mean zoster (Ramsay Hunt): add an antiviral.`},
   {h: 'Throat and tongue: IX, X, XI, XII', v: {path: 'cbt'}, p: `- **X palsy**: the palate sags on the weak side and the uvula points **away** from the lesion. Hoarse voice, choking.
- **XII palsy**: the tongue points **toward** the lesion, with wasting and fasciculation.
- **XI palsy**: weak shrug, and weak turning of the head to the **opposite** side.

**Bulbar palsy** (lower motor neuron): wasted fasciculating tongue, nasal speech. **Pseudobulbar palsy** (both upper motor neuron pathways): stiff slow tongue, brisk jaw jerk, sudden laughing or crying.`},
   {h: 'Nerves that share a room', v: {g: 'cn'}, p: `Several palsies together point to the place where those nerves meet.

| Place | Nerves | Think of |
| Cavernous sinus | III, IV, V1, V2, VI | Infection, tumour, carotid fistula |
| Cerebellopontine angle | V, VII, VIII | Vestibular schwannoma |
| Jugular foramen | IX, X, XI | Tumour, skull base fracture |
| Many, at random | Any | Meningeal cancer, sarcoid, tuberculosis |

A **sixth nerve palsy** alone can simply mean high intracranial pressure, because the nerve has a long upward course.`}],
  k: ['LR6 SO4 rest 3.', 'Third nerve palsy with a large pupil: aneurysm until proved otherwise.', 'Forehead spared: upper motor neuron.', 'Uvula away from the lesion, tongue toward it.'],
  x: [{q: 'The uvula points to the left. Which nerve is weak?', o: ['Right vagus', 'Left vagus', 'Right hypoglossal', 'Left glossopharyngeal'], a: 'Right vagus', w: 'The strong left side pulls it away from the weak right side.'}, {q: 'Hearing loss, facial numbness and later facial weakness on one side. The lesion is at the', o: ['Cerebellopontine angle', 'Cavernous sinus', 'Jugular foramen', 'Midbrain'], a: 'Cerebellopontine angle', w: 'VIII, V and VII meet there: typically a vestibular schwannoma.'}, {q: 'The whole right side of the face is weak, including the forehead. There are no other signs. This is', o: ['Bell palsy', 'Left MCA stroke', 'Trigeminal neuralgia', 'Myasthenia'], a: 'Bell palsy', w: 'Lower motor neuron pattern with no limb signs. Steroids within 72 hours.'}, {q: 'Double vision going down stairs suggests a palsy of', o: ['IV', 'VI', 'III', 'VII'], a: 'IV', w: 'Superior oblique pulls the eye down when it is turned in.'}],
  r: [['OpenStax: the cranial nerve exam', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/16-3-the-cranial-nerve-exam']]}]},

{n: 'Spinal cord and pathways', d: 'The cord, movement and sensation.', l: [
 {t: 'The spinal cord', m: 13, g: ['Identify grey and white matter parts on a slice', 'Match segments to muscles and skin', 'Tell cord level from vertebral level'],
  s: [
   {h: 'The slice', v: {f: 'os-cord', cap: 'Grey matter in an H shape, white matter around it. Below: real tissue.'}, p: `- **Dorsal horn**: sensory input arrives.
- **Ventral horn**: motor neurons leave.
- **Lateral horn**, T1 to L2: sympathetic neurons.
- **White columns**: tracts going up and down.

Each segment gives a dorsal (sensory) and a ventral (motor) root. They join to form a mixed spinal nerve.`},
   {h: 'The tracts that matter', v: {cd: ['C5', ['lcs', 'gr', 'cu', 'st']]}, p: `| Tract | Where | Carries | Crosses |
| Lateral corticospinal | Side | Movement | In the medulla |
| Dorsal columns | Back | Vibration, position, fine touch | In the medulla |
| Spinothalamic | Front and side | Pain, temperature | In the cord, within 1 to 2 segments |

In the dorsal columns the leg fibres (**gracile**) lie inside and the arm fibres (**cuneate**) outside.`, tool: {n: 'Try it: read a real cord slice', d: 'Compare C5, T8 and L3. Where is the grey matter largest, and why?', h: 'anat.html#cord/C5'}},
   {h: 'Segments, skin and reflexes', v: {f: 'os-derm', cap: 'Dermatomes: skin supplied by one root.'}, p: `| Level | Skin | Movement |
| C5 | Outer arm | Shoulder abduction |
| C6 | Thumb | Wrist extension |
| C7 | Middle finger | Elbow extension |
| C8 | Little finger | Finger flexion |
| T4 | Nipple | |
| T10 | Navel | |
| L4 | Inner shin | Knee extension |
| L5 | Top of foot, big toe | Big toe up |
| S1 | Little toe, sole | Ankle down |
| S2 to S4 | Around the anus | Sphincters |`, q: {q: 'A patient has no pinprick sensation below the navel. The cord lesion is at or above', o: ['T10', 'T4', 'L1', 'C8'], a: 'T10', w: 'The sensory level gives the lowest possible site. The lesion can be higher, so image the cord above it too.'}},
   {h: 'The cord is shorter than the spine', v: {g: 'cord'}, p: `The cord stops at **L1 to L2**. Below it the roots hang as the **cauda equina**. So the segment number and the vertebra number drift apart:

- Neck: add one. The C6 vertebra covers segment C7.
- T1 to T6: add two. The T4 vertebra covers segment T6.
- T10 to L1 vertebrae: all lumbar and sacral segments.

A fracture at T12 can therefore paralyse the bladder.`},
   {h: 'Blood supply', v: {cut: ['T8', 'ant']}, p: `- One **anterior spinal artery** feeds the front two thirds.
- Two **posterior spinal arteries** feed the dorsal columns.

The lower cord depends on one large feeder, the **artery of Adamkiewicz**, usually from the left between T9 and T12. Aortic surgery or a fall in blood pressure can stop it.

The slice shows the result: both legs weak and without pain sensation, while **vibration and position survive**.`}],
  k: ['Dorsal in, ventral out.', 'Only the spinothalamic tract crosses in the cord.', 'C6 thumb, T4 nipple, T10 navel, L5 big toe, S1 little toe.', 'The cord ends at L1 to L2.'],
  x: [{q: 'Sympathetic neurons leave the cord from', o: ['T1 to L2', 'C1 to C8', 'S2 to S4', 'L3 to S1'], a: 'T1 to L2', w: 'They lie in the lateral horn.'}, {q: 'After aortic surgery the legs are paralysed. Pain is lost but vibration is normal. This is', o: ['Anterior spinal artery infarction', 'Central cord syndrome', 'Dorsal column disease', 'Cauda equina syndrome'], a: 'Anterior spinal artery infarction', w: 'The dorsal columns have their own posterior arteries.'}, {q: 'Leg fibres in the dorsal columns run in the', o: ['Gracile fasciculus, medially', 'Cuneate fasciculus, laterally', 'Spinothalamic tract', 'Lateral corticospinal tract'], a: 'Gracile fasciculus, medially', w: 'Fibres that enter lowest lie closest to the midline.'}, {q: 'Numbness of the thumb and weak wrist extension suggest', o: ['C6', 'C8', 'T1', 'C4'], a: 'C6', w: 'The brachioradialis reflex is often reduced too.'}]},
 {t: 'The motor system', m: 12, g: ['Trace the corticospinal tract station by station', 'Localise weakness by its pattern', 'Recognise the main cord syndromes'],
  s: [
   {h: 'One long wire', v: {path: 'cst'}, p: `Motor cortex, corona radiata, internal capsule, cerebral peduncle, base of the pons, pyramid. In the lower medulla about **85 to 90% cross** and run down the lateral column to the anterior horn.

The signal is moving on the model. Watch where it changes sides.`},
   {h: 'Weakness by pattern', v: {f: 'os-cst', cap: 'Upper motor neuron in orange, lower motor neuron in green.'}, p: `| Pattern | Site |
| Face and arm more than leg, cortical signs | Cortex, MCA |
| Leg more than arm | Cortex, ACA |
| Face, arm, leg equal, no cortical signs | Internal capsule or pons |
| Cranial nerve one side, limbs the other | Brainstem |
| Arm and leg, face spared | Upper cervical cord or medulla |
| Both legs | Thoracic cord (or both ACAs) |
| One root or nerve | Peripheral |`, q: {q: 'Both legs are stiff and weak with upgoing plantars. The arms and face are normal. Image the', o: ['Thoracic and cervical cord', 'Lumbar spine only', 'Brain only', 'Brachial plexus'], a: 'Thoracic and cervical cord', w: 'Upper motor neuron signs mean the lesion is above L1. A lumbar MRI alone misses the cord.'}},
   {h: 'Half the cord: Brown-Séquard', v: {cut: ['T8', 'hemi']}, p: `Cut one half and the result is split:

- **Same side**: weakness, and loss of vibration and position.
- **Opposite side**: loss of pain and temperature, starting one or two segments below.

Read the panel under the slice and check you can explain each line.`},
   {h: 'The centre: syringomyelia', v: {cut: ['C5', 'cen']}, p: `A cavity in the centre cuts the pain fibres as they cross. Pain and temperature are lost in a **cape** over the shoulders and arms. Touch and leg strength survive at first.

If it widens, it takes the anterior horns (wasted hands) and then the lateral columns (stiff legs).

A neck extension injury in an older person with a narrow canal gives a similar **central cord syndrome**: arms weaker than legs.`},
   {h: 'The end: conus and cauda equina', v: {cd: ['L3', ['vh']]}, p: `| | Conus medullaris | Cauda equina |
| Structure | End of the cord | Roots below it |
| Weakness | Mild, both sides | Often one-sided, flaccid |
| Reflexes | Mixed | Lost |
| Pain | Little | Severe, down the leg |
| Bladder | Early | Later, sometimes |

! Back pain with **saddle numbness, urinary retention or a loose anal sphincter** needs an MRI today and a call to the spinal surgeon. Every hour counts for the bladder.`, tool: {n: 'Try it: cut the cord', d: 'Choose each syndrome at C5 and again at T8. Say the deficits aloud before you read them.', h: 'anat.html#cord/T8'}}],
  k: ['The motor tract crosses in the lower medulla.', 'Both legs with upper motor neuron signs: image the thoracic and cervical cord.', 'Brown-Séquard: power and position same side, pain opposite side.', 'Saddle numbness and retention: emergency MRI.'],
  x: [{q: 'A stab wound damages the right half of the cord at T6. Which is true?', o: ['Right leg weak, left leg has no pain sensation', 'Left leg weak, right leg has no pain sensation', 'Both legs weak', 'Right leg has no pain sensation'], a: 'Right leg weak, left leg has no pain sensation', w: 'Motor fibres are already crossed; pain fibres cross at entry.'}, {q: 'Painless burns on both hands suggest', o: ['Syringomyelia', 'Dorsal column loss', 'Brown-Séquard', 'Cauda equina'], a: 'Syringomyelia', w: 'The crossing pain fibres are cut first.'}, {q: 'Which sign separates cord compression from Guillain-Barré syndrome?', o: ['A sensory level with brisk reflexes', 'Weak legs', 'Back pain', 'Rapid onset'], a: 'A sensory level with brisk reflexes', w: 'A level and upper motor neuron signs mean cord. Very early on, reflexes can be absent in both, so image if unsure.'}, {q: 'Where do most corticospinal fibres cross?', o: ['Lower medulla', 'Midbrain', 'Pons', 'At each cord segment'], a: 'Lower medulla', w: 'At the pyramidal decussation.'}]},
 {t: 'Sensation: touch and pain', m: 12, g: ['Trace both sensory pathways', 'Use split sensory loss to localise', 'Explain referred pain and pain control'],
  s: [
   {h: 'Two pathways side by side', v: {f: 'os-asc', cap: 'Left: dorsal columns. Right: spinothalamic tract. Look at where each one crosses.'}, p: `Both use **three neurons**, and the **second** neuron always crosses.

| | Dorsal column | Spinothalamic |
| Carries | Vibration, position, fine touch | Pain, temperature, crude touch |
| Second neuron starts | Lower medulla | Dorsal horn |
| Crosses | Lower medulla | Cord |
| Relay | Thalamus VPL | Thalamus VPL |`},
   {h: 'Dorsal columns', v: {path: 'dcml'}, p: `A fibre from the big toe runs up the **same side** all the way to the medulla without a synapse: the longest neuron in the body.

Loss of position sense causes **sensory ataxia**: unsteady in the dark, high-stepping, positive **Romberg**.

Causes: vitamin B12 or copper deficiency, nitrous oxide, tabes dorsalis, cervical compression, MS.`},
   {h: 'Spinothalamic tract', v: {path: 'stt'}, p: `Pain fibres synapse in the dorsal horn, cross in front of the central canal over one or two segments, and climb in the front of the cord.

In the medulla this tract is at the **side** and the medial lemniscus is in the **middle**, so a lateral medullary lesion takes pain and spares vibration. By the midbrain they run together.`, q: {q: 'Pinprick is lost on the left body, vibration is normal. Where can the lesion NOT be?', o: ['Left lateral cord', 'Right lateral cord', 'Right lateral medulla', 'Right anterior cord'], a: 'Left lateral cord', w: 'Pain fibres cross at entry, so left body pain travels up the right side of the cord and brainstem.'}},
   {h: 'The face is different', v: {path: 'tri'}, p: `Face pain enters the pons with V, runs **down** to the medulla and upper neck in the spinal trigeminal tract, then crosses and climbs.

So in the **lateral medulla** one lesion catches face pain fibres **before** they cross and body pain fibres **after** they cross. The result, numb face on one side and numb body on the other, is almost a signature of **Wallenberg syndrome**.`},
   {h: 'Referred pain and the gate', v: {f: 'os-pain', cap: 'Where pain from inner organs is felt.'}, p: `Organ and skin fibres share the same dorsal horn neurons, so the brain blames the skin. Heart pain is felt in the left arm (T1 to T4), the diaphragm in the shoulder (C3 to C5).

Pain is adjustable. Touch fibres close the "gate" in the dorsal horn, which is why rubbing helps. The brainstem sends signals down through serotonin and noradrenaline. **Amitriptyline** and **duloxetine** strengthen that path; **gabapentin** and **pregabalin** calm calcium channels in the dorsal horn.`, tool: {n: 'Try it: ten short patients', d: 'Scroll below the pathways to "Now find the lesion" and answer all ten.', h: 'anat.html#paths/stt'}}],
  k: ['The second neuron crosses.', 'Vibration crosses in the medulla; pain crosses in the cord.', 'Pain and vibration lost separately: cord or medulla. Lost together: midbrain and above, or a nerve.', 'Face one side, body the other: lateral medulla.'],
  x: [{q: 'A vegan has numb feet, falls in the dark and has absent vibration sense. Check', o: ['Vitamin B12', 'Vitamin D', 'Thyroid scan', 'Creatine kinase'], a: 'Vitamin B12', w: 'Subacute combined degeneration: dorsal columns and lateral columns. Nitrous oxide use can cause it too.'}, {q: 'Romberg sign is positive when', o: ['The patient sways only after closing the eyes', 'The patient sways with eyes open', 'The arm drifts down', 'The patient cannot walk heel to toe'], a: 'The patient sways only after closing the eyes', w: 'It tests position sense, not the cerebellum.'}, {q: 'Pain from the diaphragm is often felt in the', o: ['Shoulder', 'Groin', 'Jaw', 'Knee'], a: 'Shoulder', w: 'The phrenic nerve and shoulder skin share C3 to C5.'}, {q: 'Numb right face and numb left body for pain. The lesion is in the', o: ['Right lateral medulla', 'Left lateral medulla', 'Right thalamus', 'Left pons'], a: 'Right lateral medulla', w: 'Face on the side of the lesion, body on the other.'}],
  r: [['OpenStax: sensory perception', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception']]}]},

{n: 'Special systems', d: 'Vision, hearing, autonomic control and consciousness.', l: [
 {t: 'Vision and eye movements', m: 14, g: ['Localise any visual field defect', 'Test the pupils and explain a relative afferent defect', 'Recognise internuclear ophthalmoplegia'],
  s: [
   {h: 'From light to cortex', v: {f: 'os-field', cap: 'Each half of the world goes to the opposite hemisphere.'}, p: `Retina, optic nerve, **chiasm**, optic tract, **lateral geniculate nucleus**, optic radiation, **primary visual cortex**.

At the chiasm the fibres from the **inner** half of each retina cross. They see the outer half of the world. After the chiasm, each tract carries the opposite half of the world from both eyes.`},
   {h: 'Fields tell you where', v: {path: 'opt'}, p: `| Defect | Site |
| One eye blind | Retina or optic nerve |
| Outer halves of both fields | Chiasm |
| Same half in both eyes | Behind the chiasm, opposite side |
| Upper quarter, both eyes | Temporal lobe (Meyer loop), opposite side |
| Lower quarter, both eyes | Parietal lobe, opposite side |
| Same half, central vision spared | Occipital lobe, PCA |

"**Pie in the sky**" is temporal; "pie on the floor" is parietal.`, q: {q: 'Both eyes miss the upper left quarter. Where is the lesion?', o: ['Right temporal lobe', 'Left temporal lobe', 'Right parietal lobe', 'Optic chiasm'], a: 'Right temporal lobe', w: 'Upper field fibres loop through the temporal lobe opposite the lost field.'}},
   {h: 'The pupil reflex', v: {f: 'os-pupil', cap: 'Light in one eye narrows both pupils.'}, p: `In on **II**, out on **III**. The signal reaches both Edinger-Westphal nuclei, so both pupils narrow.

**Swinging light test**: move the light from the good eye to the bad eye. If both pupils **widen**, the bad optic nerve is sending a weaker signal: a **relative afferent pupillary defect**. It means optic nerve or severe retinal disease, and it is the key sign of optic neuritis.

| Pupil | Think of |
| Large, not reacting, ptosis | Third nerve compression |
| Small, mild ptosis | Horner syndrome |
| Small, irregular, reacts to near only | Argyll Robertson: syphilis |
| Both pinpoint | Opioids, pontine haemorrhage |
| Large, slow, otherwise well | Adie pupil, or drops |`},
   {h: 'Looking sideways together', v: {path: 'mlf'}, p: `To look right, the right pontine gaze centre drives the right **sixth** nucleus. The sixth nucleus moves the right eye out, and sends a fibre up the opposite **medial longitudinal fasciculus** (MLF) to the left **third** nucleus, which moves the left eye in.

Cut the left MLF and the left eye cannot turn in, while the right eye turns out and shakes. This is a left **internuclear ophthalmoplegia**.`},
   {h: 'See it in a patient', v: {f: 'ino', cap: 'Nine directions of gaze in a young person with a first attack of MS: neither eye turns in fully on side gaze.'}, p: `In a young person, a bilateral internuclear ophthalmoplegia is **multiple sclerosis** until proved otherwise. In an older person, one side is usually a small **stroke**.

**Gaze centres**: horizontal gaze is in the **pons**, vertical gaze in the **midbrain**. Failure to look up with large, slow pupils points to pressure on the back of the midbrain (Parinaud syndrome), for example from a pineal tumour or hydrocephalus.`}],
  k: ['One eye: in front of the chiasm. Both eyes, same side: behind it.', 'Upper quarter temporal, lower quarter parietal.', 'Pupils widen when the light swings to the bad eye: afferent defect.', 'An eye that will not turn in, with the other shaking: MLF.'],
  x: [{q: 'Painful loss of vision in one eye with a relative afferent defect in a 26-year-old. Most likely', o: ['Optic neuritis', 'Occipital stroke', 'Migraine', 'Cataract'], a: 'Optic neuritis', w: 'Pain on eye movement, loss of colour, afferent defect. MRI brain and orbits next.'}, {q: 'Horizontal gaze is organised in the', o: ['Pons', 'Midbrain', 'Medulla', 'Thalamus'], a: 'Pons', w: 'Vertical gaze is in the midbrain.'}, {q: 'Left homonymous hemianopia with a normal motor examination suggests a stroke of the', o: ['Right posterior cerebral artery', 'Left posterior cerebral artery', 'Right anterior cerebral artery', 'Basilar perforators'], a: 'Right posterior cerebral artery', w: 'Occipital cortex opposite the lost field.'}, {q: 'Both pupils are pinpoint and breathing is slow. Give', o: ['Naloxone', 'Atropine', 'Mannitol', 'Flumazenil'], a: 'Naloxone', w: 'Opioid toxicity. A pontine haemorrhage is the main alternative, with quadriparesis.'}]},
 {t: 'Hearing, balance and dizziness', m: 12, g: ['Follow sound from ear to cortex', 'Use Rinne and Weber', 'Separate a brain cause from an ear cause of vertigo'],
  s: [
   {h: 'The ear', v: {f: 'os-ear', cap: 'Outer, middle and inner ear.'}, p: `Sound moves the eardrum, then three small bones, then the fluid of the **cochlea**. High notes are read at the base, low notes at the tip. Age and noise damage the base first, so high notes go first.`},
   {h: 'Hair cells', v: {f: 'os-hair', cap: 'Bending the hairs opens channels and starts the signal.'}, p: `Hair cells turn movement into voltage. They do not grow back. **Aminoglycosides, cisplatin** and high-dose loop diuretics destroy them.

The signal runs: cochlear nuclei, superior olive, lateral lemniscus, inferior colliculus, medial geniculate, Heschl gyrus. It goes up **both sides** after the first relay, so deafness in one ear means the ear or the nerve, not the brain.`},
   {h: 'Two tuning fork tests', v: {f: 'os-coch', cap: 'Inside the cochlea.'}, p: `Use a 512 Hz fork.

| | Rinne | Weber |
| Normal | Air louder than bone | Middle |
| Conductive loss | **Bone** louder in that ear | To the **bad** ear |
| Sensorineural loss | Air louder than bone, both reduced | To the **good** ear |

! Sudden sensorineural hearing loss is an emergency. Steroids work best in the first days. If it comes with vertigo and facial weakness, think of an AICA stroke.`, q: {q: 'Weber goes to the right ear. In the right ear bone is louder than air. This is', o: ['Right conductive loss', 'Right sensorineural loss', 'Left conductive loss', 'Left sensorineural loss'], a: 'Right conductive loss', w: 'Weber goes to the side of a conductive loss, and Rinne is negative there.'}},
   {h: 'Balance organs', v: {f: 'os-scc', cap: 'Semicircular canals sense turning.'}, p: `- **Semicircular canals** sense turning.
- **Utricle and saccule** sense gravity and straight-line movement.

The **vestibulo-ocular reflex** moves the eyes opposite to the head so the picture stays still. Test it with the head impulse: turn the head quickly while the patient looks at your nose. A catch-up jump of the eyes means the **ear or nerve** on that side is weak.`},
   {h: 'Is it the ear or the brain?', v: {f: 'os-vor', cap: 'The vestibulo-ocular reflex uses three neurons.'}, p: `For a patient who is dizzy **right now**, continuously, with nystagmus, use **HINTS**:

| Test | Ear (safe) | Brain (stroke) |
| Head impulse | Catch-up jump | **Normal** |
| Nystagmus | One direction only | Changes direction, or vertical |
| Test of skew | Eyes level | One eye drops |

One brain sign is enough to call it a stroke. In trained hands HINTS beats an early MRI, which can miss a posterior stroke in the first 48 hours.

If attacks last seconds and come with rolling in bed, it is **BPPV**: do the Dix-Hallpike test, then the Epley manoeuvre. HINTS does not apply.`, d: `**Three patterns of vertigo:** seconds, with head movement: BPPV. Minutes to hours, with ear fullness and hearing loss: Ménière disease; or with headache features: vestibular migraine. Days, continuous: vestibular neuritis or stroke.`}],
  k: ['One deaf ear: ear or nerve, not brain.', 'Weber goes to the bad ear in conductive loss, to the good ear in nerve loss.', 'Continuous vertigo: HINTS. A normal head impulse is the worrying one.', 'Seconds with head movement: BPPV, treat with Epley.'],
  x: [{q: 'Continuous vertigo for a day. The head impulse is normal and nystagmus changes direction. This is', o: ['A central cause: treat as stroke', 'Vestibular neuritis', 'BPPV', 'Ménière disease'], a: 'A central cause: treat as stroke', w: 'Both are central signs on HINTS.'}, {q: 'Vertigo for 20 seconds each time the patient rolls over in bed. Next step', o: ['Dix-Hallpike test', 'CT head', 'HINTS', 'Start betahistine'], a: 'Dix-Hallpike test', w: 'Typical BPPV. If positive, treat with the Epley manoeuvre.'}, {q: 'Which drug can destroy hair cells?', o: ['Gentamicin', 'Amoxicillin', 'Levetiracetam', 'Aspirin 75 mg'], a: 'Gentamicin', w: 'Aminoglycosides are toxic to the inner ear.'}]},
 {t: 'The autonomic nervous system', m: 11, g: ['Compare the two divisions', 'Localise Horner syndrome', 'Explain a neurogenic bladder and autonomic dysreflexia'],
  s: [
   {h: 'Two neurons out', v: {f: 'os-somaut', cap: 'Autonomic output uses two neurons; somatic output uses one.'}, p: `A motor nerve to skeletal muscle is one neuron. Autonomic output uses **two**, with a ganglion between them.

The first always releases **acetylcholine**. The second releases **noradrenaline** in the sympathetic system and **acetylcholine** in the parasympathetic. Sweat glands are the exception: sympathetic, but acetylcholine.`},
   {h: 'Sympathetic: ready', v: {f: 'os-symp', cap: 'Sympathetic outflow from T1 to L2.'}, p: `Leaves the cord from **T1 to L2**, relays close to the spine and spreads widely.

Pupils widen, heart speeds up, airways open, gut slows, bladder holds, skin sweats.`},
   {h: 'Parasympathetic: rest', v: {f: 'os-para', cap: 'Parasympathetic outflow from the brainstem and sacral cord.'}, p: `Leaves with cranial nerves **III, VII, IX, X** and from **S2 to S4**, and relays near the organ.

Pupils narrow, heart slows, gut moves, glands secrete, bladder empties.

! Anticholinergic drugs (tricyclics, old antihistamines, bladder drugs) block this side: dry mouth, constipation, retention, blurred vision, confusion. In older patients check the drug list before you diagnose dementia.`},
   {h: 'Horner syndrome', v: {bs: [33, ['Sp5', 'Amb', 'icp']]}, p: `**Small pupil, slight ptosis, no sweating** on one side. The sympathetic path to the eye has three neurons and never crosses:

1. Hypothalamus, down through the **lateral brainstem** to T1. Lesion: Wallenberg stroke, cord lesion.
2. T1, over the **lung apex**, up the neck. Lesion: Pancoast tumour, neck surgery.
3. Up the **carotid** to the eye. Lesion: carotid dissection.

A painful Horner syndrome of recent onset means **carotid dissection** until a CT or MR angiogram says otherwise.`, q: {q: 'A smoker has a small pupil and slight ptosis on the right, with wasting of the right hand. Image the', o: ['Lung apex', 'Pituitary', 'Lumbar spine', 'Orbit only'], a: 'Lung apex', w: 'Pancoast tumour: it takes the sympathetic chain and the T1 root together.'}},
   {h: 'Bladder and cord injury', v: {cd: ['T8', ['iz']]}, p: `| Lesion | Bladder |
| Frontal lobe | Empties normally at the wrong time |
| Cord above the sacral segments | Small, spastic, with the sphincter fighting it |
| Sacral cord or cauda equina | Large, floppy, overflows |

**Autonomic dysreflexia** occurs with cord injury at or above **T6**. A full bladder or bowel below the lesion sets off a sympathetic surge the brain cannot stop: pounding headache, very high pressure, slow pulse, flushing above the level. Sit the patient up, loosen clothing, and **empty the bladder**.`}],
  k: ['Sympathetic T1 to L2; parasympathetic III, VII, IX, X and S2 to S4.', 'Horner: brainstem, lung apex or carotid.', 'New painful Horner: carotid dissection.', 'Dysreflexia: cord lesion at or above T6; find the full bladder.'],
  x: [{q: 'A man with a C6 cord injury has a pounding headache and BP 210/110. First action', o: ['Sit him up and check the catheter', 'CT head', 'Lie him flat', 'Give paracetamol and wait'], a: 'Sit him up and check the catheter', w: 'Autonomic dysreflexia. Remove the trigger, most often a blocked catheter or full bowel.'}, {q: 'Sudden neck pain with a small left pupil and slight ptosis. Suspect', o: ['Left carotid dissection', 'Left third nerve palsy', 'Right MCA stroke', 'Myasthenia'], a: 'Left carotid dissection', w: 'The third sympathetic neuron runs on the carotid wall.'}, {q: 'The bladder empties under control of', o: ['S2 to S4', 'T10 to T12', 'L1 to L2', 'C3 to C5'], a: 'S2 to S4', w: 'Parasympathetic outflow through the pelvic nerves.'}],
  r: [['OpenStax: divisions of the autonomic nervous system', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system']]},
 {t: 'Sleep, arousal and consciousness', m: 12, g: ['Explain what keeps us awake', 'Assess a patient in coma', 'Separate coma, vegetative and minimally conscious states'],
  s: [
   {h: 'Awake is an active state', v: {bs: [14, ['LC', 'DR', 'ml', 'scp']]}, p: `Neurons in the upper brainstem (noradrenaline from the locus coeruleus, serotonin from the raphe, acetylcholine), the hypothalamus (histamine, **orexin**) and the basal forebrain keep the cortex switched on. Together they are the **ascending arousal system**.

Consciousness has two parts: **arousal** (awake) and **awareness** (content). Arousal needs the brainstem and thalamus. Awareness needs the cortex.`},
   {h: 'Sleep', v: {f: 'eeg-n2', cap: 'Real EEG in stage N2: a spindle (red box) and a K-complex (blue box).'}, p: `| Stage | EEG | Body |
| Awake, eyes closed | Alpha, 8 to 13 Hz | |
| N1 | Theta | Slow rolling eyes |
| N2 | Spindles, K-complexes | Half of the night |
| N3 | Slow delta waves | Hard to wake; sleepwalking |
| REM | Fast, like waking | Dreams, muscles paralysed |

A cycle lasts about 90 minutes. N3 fills the first part of the night, REM the last part.

Acting out dreams (**REM sleep behaviour disorder**) can come years before Parkinson disease. Sleep loss brings on seizures.`},
   {h: 'What causes coma', v: {g: 'stem'}, p: `Only two kinds of problem cause coma:

- The **arousal system** in the upper brainstem or thalamus is damaged or squeezed.
- **Both hemispheres** fail: low glucose, drugs, low oxygen, infection, seizures, metabolic disease.

A stroke in **one** hemisphere does not cause coma at the start. If it does later, the swollen brain is pressing on the brainstem.`, q: {q: 'A patient with a large left MCA stroke was alert yesterday and is now drowsy with a large left pupil. What is happening?', o: ['Brain swelling with herniation', 'A normal course', 'A new right stroke', 'Too much sleep'], a: 'Brain swelling with herniation', w: 'The temporal lobe is pressing on the third nerve and midbrain. This is a neurosurgical emergency.'}},
   {h: 'Examining coma', v: {f: 'ich-grow', cap: 'A large deep haemorrhage pushing the midline across, growing between two scans.'}, p: `Airway, breathing, circulation, **glucose** first. Then:

1. **Glasgow Coma Scale**: eyes 4, verbal 5, motor 6. Report the parts, not only the sum. The motor score carries most information.
2. **Pupils**: one large means herniation; both pinpoint, opioids or pons; mid-size fixed, midbrain.
3. **Eye movements**: doll's eyes or caloric test for the brainstem.
4. **Motor**: flexor posturing is above the midbrain; extensor posturing is lower and worse.
5. **Breathing pattern.**

Reacting pupils in a deep coma suggest a metabolic or drug cause.`},
   {h: 'After coma', v: {f: 'eeg-awake', cap: 'Normal waking EEG with a clear 10 Hz rhythm. Its return is a good sign after coma.'}, p: `| State | Awake? | Aware? |
| Coma | No | No |
| Unresponsive wakefulness (vegetative) | Yes, eyes open | No |
| Minimally conscious | Yes | Yes, inconsistently |
| Locked-in | Yes | **Fully** |
| Brain death | No | No; brainstem reflexes and breathing absent |

Bedside examination misses awareness in many patients, so use a structured scale (**Coma Recovery Scale-Revised**) and repeat it. With functional MRI or EEG, some patients who look unresponsive can follow commands: **cognitive motor dissociation**.`}],
  k: ['Arousal: brainstem and thalamus. Awareness: cortex.', 'Coma needs the brainstem or both hemispheres.', 'One large pupil in a drowsy patient: herniation.', 'Repeat the examination before you say "not aware".'],
  x: [{q: 'Eyes open, sleep-wake cycles present, no sign of awareness on repeated testing. This is', o: ['Unresponsive wakefulness syndrome', 'Coma', 'Locked-in syndrome', 'Brain death'], a: 'Unresponsive wakefulness syndrome', w: 'Arousal has returned without awareness.'}, {q: 'Sleep spindles and K-complexes mark stage', o: ['N2', 'N1', 'N3', 'REM'], a: 'N2', w: 'N3 has slow delta waves.'}, {q: 'A single small stroke in the right frontal lobe can cause coma', o: ['No, not by itself', 'Yes, always', 'Only on the left', 'Only in the young'], a: 'No, not by itself', w: 'Coma needs the arousal system or both hemispheres.'}, {q: 'First bedside test in any unconscious patient', o: ['Blood glucose', 'EEG', 'MRI', 'Lumbar puncture'], a: 'Blood glucose', w: 'Low glucose is quick to find, quick to treat and dangerous to miss.'}]}]}
]};
