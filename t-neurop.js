/* Tutorial: nerve conduction and EMG, from zero. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('neurop', {n: 'Nerve and muscle tests', d: 'Nerve conduction and needle EMG from zero: axon or myelin, nerve or muscle.', ch: [
{h: 'Two tests, two questions', s: [
  {v: 'f:np-ncs-disp', t: 'Test 1 is **nerve conduction**. It asks: does the cable work?', p: 'A small shock on the skin over the nerve. A sticker on the muscle records the answer.'},
  {v: 'tr:neurop/emg/healthy', t: 'Test 2 is the **EMG**. It asks: does the muscle get its orders?', p: 'A thin needle in the muscle listens while the patient rests and then pushes.'},
  {v: 'f:np-nerve-normal', t: 'This is a healthy nerve, cut across.', p: 'Each dark ring is **myelin**, the cover. The light centre is the **axon**, the wire. Every nerve disease hurts one of the two first.', m: [['>', 62, 41, 'Myelin ring', 40]]},
]},
{h: 'Nerve conduction', s: [
  {v: 'f:np-ncs-disp', t: 'Read the **upper** curve first. This is the answer of the muscle.', p: 'The first thin spike is only the shock. Then comes a wave.', m: [['>', 21, 21, 'Answer of the muscle', 30]]},
  {t: 'The **height** tells you how many axons work.', p: 'Low from the start means: axons are lost.', m: [['l', 21, 21, 21, 57, 'Height']]},
  {t: 'The **time** to the start tells you about the myelin.', p: 'Myelin makes the signal fast. Late and slow means: the cover is damaged.', m: [['l', 5, 62, 13, 62, 'Delay']]},
  {t: 'Now the lower curve: a shock **further away** on the same nerve.', p: 'It comes late, low and spread out. The fibres no longer arrive together. This points to damaged **myelin**.', m: [['>', 45, 62, 'Late, low, wide', 60]]},
  {v: 'f:np-ncs-block', t: 'Here the second answer is almost **gone**.', p: 'The signal is stopped on the way. This is **conduction block**: a myelin problem that can be treated.', m: [['>', 26, 7, 'Near shock', 30], ['>', 39, 86, 'Far shock: almost nothing', 60]]},
  {ask: 'The answer is **low**, but the speed is normal. What is damaged?', v: 'f:np-diab-nerve', o: ['The axons', 'The myelin', 'The muscle', 'Nothing'], a: 'The axons', w: 'Few wires, but each one is fast. Diabetes and alcohol are typical causes.'},
  {ask: 'Speed very **slow**, answers late, height nearly kept. What is damaged?', v: 'f:np-ncs-disp', o: ['The myelin', 'The axons', 'The brain', 'The skin'], a: 'The myelin', w: 'Think of Guillain-Barré syndrome and CIDP. These can be treated, so do not miss them.'},
]},
{h: 'EMG: nerve or muscle?', s: [
  {v: 'tr:neurop/emg/healthy', t: 'A healthy muscle, pushing gently.', p: 'Each little group of spikes is one **motor unit**: one nerve cell and all its muscle fibres.', m: [['t', .328, .358, 'One unit', 0]]},
  {v: 'tr:neurop/emg/nerve', t: 'Nerve damage: **few, but very large** units.', p: 'Many nerve cells have died. The ones that are left took over their muscle fibres, so each unit became bigger.', m: [['t', .06, .086, 'Big unit', 0]]},
  {v: 'tr:neurop/emg/muscle', t: 'Muscle disease: **many, small, jagged** units.', p: 'The nerve is fine, but each unit has lost fibres. So the body calls many units for a small push.', m: [['t', .218, .256, 'Jagged', 0]]},
  {ask: 'Which one is the **nerve** disease? Tap it.', v: ['tr:neurop/emg/muscle', 'tr:neurop/emg/nerve'], pick: 1, w: 'One large unit, again and again, with silence between.', hint: 'Few and large is nerve. Many and small is muscle.'},
  {t: 'Before the push, the muscle must be **silent**.', p: 'Small spikes at rest, called fibrillations, mean that muscle fibres have lost their nerve. They appear only after 2 to 3 weeks. So do not test too early.'},
]},
{h: 'Put it together', s: [
  {v: 'f:np-diab-nerve', t: 'The same in the microscope: **axons are lost** in diabetes.', p: 'Compare it with the healthy nerve. There are few dark rings left.', m: [['>', 18, 16, 'A cluster grows back', 90]]},
  {v: 'f:np-onion', t: 'And **onion bulbs**: myelin lost and rebuilt many times.', p: 'You see this in inherited neuropathy, Charcot-Marie-Tooth disease.', m: [['o', 42, 47, 8, 'Onion bulb']]},
  {ask: 'Weak thighs, normal feeling, high muscle enzyme. The EMG shows many small units. What is it?', v: 'tr:neurop/emg/muscle', o: ['A muscle disease', 'A nerve disease', 'A cord disease', 'A stroke'], a: 'A muscle disease', w: 'Near the trunk, no loss of feeling, small units: muscle.'},
  {v: 'f:np-ncs-disp', t: 'Your order for every report.', p: '1. Motor and **sensory**: which are abnormal?\n2. Height low: axon. Slow, late, block: myelin.\n3. Both sides the same, or patchy?\n4. EMG at rest: silent?\n5. Units: large (nerve) or small (muscle)?\n6. Does it fit the patient?'},
]}]});
