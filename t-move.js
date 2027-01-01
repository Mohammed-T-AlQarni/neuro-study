/* Tutorial: movement disorders, tremor recordings and MRI signs. After the MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('move', {n: 'Movement disorders', d: 'Read a tremor, then the scans: dopamine, hummingbird, hot cross bun, panda.', ch: [
{h: 'Read a tremor', s: [
  {v: 'tr:move/tremor/pdrest', t: 'A watch on each wrist records the **shaking**.', p: 'Two rows: left wrist and right wrist. This man has Parkinson disease, and his hands lie still on his lap.'},
  {t: 'Count: about **4 beats in one second**.', p: 'It is regular like a clock and only on **one side**.', m: [['t', 3, 4, 'One second', 1]]},
  {v: 'tr:move/tremor/pdhold', t: 'He lifts his arms, and the tremor goes away.', p: 'So it is a **rest tremor**. This is the tremor of Parkinson disease.'},
  {v: 'tr:move/tremor/etrest', t: 'Another man. At rest: **nothing**.', p: 'Look at the numbers on the left: this scale is finer than before. Still you see almost nothing.'},
  {v: 'tr:move/tremor/ethold', t: 'He lifts his arms, and **both** hands shake.', p: 'This is an **action tremor** on both sides: essential tremor. Cups and spoons are the problem, not the hand in the lap.', m: [['t', 3, 4, 'One second', 0]]},
  {ask: 'Both hands were recorded at **rest**. Which one is Parkinson disease? Tap it.', v: ['tr:move/tremor/etrest', 'tr:move/tremor/pdrest'], pick: 1, w: 'Strong, regular shaking at rest, on one side.', hint: 'Parkinson tremor is there at rest.'},
  {v: 'tr:move/tremor/pdnone', t: 'No tremor does **not** exclude Parkinson disease.', p: 'This woman has it, and both lines are flat. **Slowness** is the sign you must find.'},
]},
{h: 'The dopamine scan', s: [
  {v: 'f:mv-dat-abn2', t: 'A is abnormal, B is normal.', p: 'In B you see two **commas**. In A the tails are gone: dopamine cells are lost.', m: [['o', 28, 37, 7, 'Dots'], ['o', 73, 40, 8, 'Commas']]},
  {ask: 'In **essential tremor** the scan shows', v: 'f:mv-dat-et', o: ['Two commas: normal', 'Two dots', 'Nothing at all', 'One comma and one dot'], a: 'Two commas: normal', w: 'The dopamine cells are healthy. The scan helps when you cannot decide between the two.', m: [['o', 48, 47, 15, 'Two full commas']]},
  {t: 'The scan cannot tell Parkinson disease from its **look-alikes**.', p: 'In all of them dopamine cells are lost. For that you need the examination and the MRI.'},
]},
{h: 'MRI signs of the look-alikes', s: [
  {v: 'hsag/t1/11', t: 'The normal midline: the **midbrain** is round and full.', p: 'It sits on top of the pons.', m: [['>', 56, 62, 'Midbrain', 180], ['>', 55, 73, 'Pons', 180]]},
  {v: 'f:mv-psp-hum', t: 'The **hummingbird**: progressive supranuclear palsy.', p: 'The midbrain is thin like the beak of a bird. The patient falls backwards early and cannot look down.', m: [['>', 61.5, 49, 'Thin midbrain', 90], ['>', 55, 60, 'Normal pons', 200]]},
  {v: 'f:mv-hcb', t: 'The **hot cross bun**: multiple system atrophy.', p: 'A pale cross in the pons. The patient faints on standing and has trouble with the bladder early.', m: [['o', 23, 52, 10, 'Cross in the pons']]},
  {v: 'f:mv-msap', t: 'A thin bright line outside the **putamen**: also multiple system atrophy.', p: 'Levodopa helps little.', m: [['>', 16, 33, 'Bright rim', 130], ['>', 85, 50, 'Bright rim', 30]]},
  {ask: 'Which one is the **hummingbird**? Tap it.', v: ['hsag/t1/11', 'f:mv-psp-hum'], pick: 1, w: 'The midbrain is thin and hollow at the top.', hint: 'Compare the top of the brainstem.'},
]},
{h: 'Young patients', s: [
  {v: 'f:mv-panda', t: 'The **face of the giant panda**: Wilson disease.', p: 'The midbrain on T2. Copper damages it. Every young person with a movement disorder gets a copper test, because it can be **treated**.', m: [['o', 50, 48, 13, 'Midbrain']]},
  {v: 'f:mv-hd', t: 'The caudate shrinks: **Huntington disease**.', p: 'Normally it bulges into the front horn. Here it is flat, so the horns look square. Restless dancing movements, a change of character, and a parent with the same.', m: [['o', 74, 42, 7, 'Flat caudate, wide horns']]},
  {v: 'f:mv-hemi', t: 'Sudden flinging of one side: look for a **small bleed or infarct** deep in the brain.', p: 'This tiny bleed is in the left thalamus. Her right arm and leg were flying around.', m: [['>', 51, 46, 'Small bleed', 30]]},
  {v: 'tr:move/tremor/pdrest', t: 'Your order.', p: '1. Watch the hands **at rest**, then held out, then drinking.\n2. Test the **speed** of finger taps.\n3. One side or both?\n4. Early falls, fainting, eyes that cannot look down? Think of a look-alike.\n5. Under 50: copper.'},
]}]});
