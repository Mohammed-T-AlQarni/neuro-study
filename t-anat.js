/* Tutorial: a first walk around the brain, in 3D and on the scan. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('anat', {n: 'Around the brain', d: 'Lobes, strips, deep parts, brainstem and cord: first in 3D, then on a real scan.', ch: [
{h: 'The lobes', s: [
  {v: 'j:{"g":"all"}', t: 'This is the whole central nervous system.', p: 'Brain, cerebellum, brainstem, spinal cord. Turn it with your finger and pinch to zoom.'},
  {v: 'j:{"g":"brain"}', t: 'Each colour is a **lobe**.', p: 'Blue is frontal, yellow is parietal, green is temporal, and the occipital lobe is at the back.'},
  {v: 'hsag/t1/3', t: 'The same on a real scan, from the **left side**.', p: 'The **frontal lobe** plans, moves and speaks.', m: [['fl', 'Frontal lobe']]},
  {t: 'The **parietal lobe** feels and finds its way in space.', p: 'It starts just behind the central sulcus.', m: [['pl', 'Parietal lobe']]},
  {t: 'The **temporal lobe** hears, understands words and remembers.', p: 'It lies below the Sylvian fissure.', m: [['tl', 'Temporal lobe']]},
  {v: 'hsag/t1/7', t: 'The **occipital lobe** sees.', p: 'It is at the very back. Below it is the **cerebellum**, which keeps movement smooth.', m: [['ol', 'Occipital lobe'], ['cb', 'Cerebellum']]},
  {ask: 'Tap the **temporal lobe**.', v: 'hsag/t2/3', hit: ['tl'], m: [['tl', 'Temporal lobe']], w: 'Below the long groove, beside the ear.', hint: 'It is the lowest lobe, near the ear.'},
]},
{h: 'The strips of the cortex', s: [
  {v: 'j:{"ctx":["Precentral"],"c":"#ff6f61","side":"L"}', t: 'The **motor strip** moves the other side of the body.', p: 'The left strip moves the right hand. The leg is at the top, the face is at the bottom.'},
  {v: 'j:{"ctx":["Postcentral"],"c":"#4fb0ff","side":"L"}', t: 'Right behind it: the **sensory strip**.', p: 'It has the same order: leg at the top, face at the bottom.'},
  {v: 'j:{"ctx":["Pars Opercularis","Pars Triangularis"],"c":"#ff6f61","side":"L"}', t: '**Broca**: making speech.', p: 'If it is damaged, the patient understands but speaks slowly, in single words. It is on the left in most people.'},
  {v: 'j:{"ctx":["Superior Temporal","Supramarginal"],"c":"#45d199","side":"L"}', t: '**Wernicke**: understanding speech.', p: 'It lies at the back of this area. If it is damaged, words flow but make no sense.'},
  {ask: 'The right face and arm are weak, and the patient cannot find words. Where is the damage?', v: 'j:{"ctx":["Precentral","Pars Opercularis","Pars Triangularis"],"c":"#ff6f61","side":"L"}', o: ['Left side of the brain, outer part', 'Right side of the brain, outer part', 'Cerebellum', 'Spinal cord'], a: 'Left side of the brain, outer part', w: 'Motor strip for face and arm, and Broca beside it: the area of the left middle cerebral artery.'},
]},
{h: 'The deep parts', s: [
  {v: 'j:{"g":"deep"}', t: 'Inside lie the **basal ganglia** and the **thalamus**.', p: 'The outer brain is shown like glass. Turn it.'},
  {v: 'hax/t1/15', t: 'On a slice they look like this.', p: '**Caudate** and **putamen** start and stop movements. Parkinson disease starves them of dopamine.', m: [['caud', 'Caudate'], ['put', 'Putamen']]},
  {t: 'The **thalamus** is the gate to the cortex.', p: 'Touch, vision and hearing pass here. Only smell does not.', m: [['thal', 'Thalamus']]},
  {v: 'hcor/t1/11', t: 'The **hippocampus** makes new memories.', p: 'Here from the front, at the inner edge of the temporal lobe.', m: [['hip', 'Hippocampus']]},
  {v: 'j:{"g":"vent"}', t: 'The **ventricles** hold the fluid.', p: 'Two side ventricles, then the third, a narrow channel, then the fourth. If the channel is blocked, everything above it swells.'},
  {ask: 'Tap the **caudate**.', v: 'hax/t2/15', hit: ['caud'], m: [['caud', 'Caudate']], w: 'It bulges into the front horn of the ventricle.', hint: 'Find the front horn of the ventricle. The caudate lies in its side wall.'},
]},
{h: 'Brainstem and cord', s: [
  {v: 'j:{"g":"stem"}', t: 'The **brainstem**: midbrain, pons, medulla.', p: 'It holds waking, breathing and most nerves of the face. Small damage here is a big problem.'},
  {v: 'hsag/t1/11', t: 'The same from the side on the scan.', p: 'Pons is the belly in the middle.', m: [['>', 56, 62, 'Midbrain', 180], ['>', 55, 73, 'Pons', 180], ['>', 61.5, 88, 'Medulla', 180]]},
  {v: 'j:{"cd":["C5",["lcs","gr","cu","st"]]}', t: 'The **cord**, cut across. The front is at the top.', p: 'The middle is grey, around it run the tracts. Learn only three: movement, position, and pain.'},
  {v: 'j:{"path":"cst"}', t: 'The movement tract **crosses** in the medulla.', p: 'So damage in the brain gives weakness on the other side. Damage in the cord gives weakness on the same side.'},
  {ask: 'The **right** half of the cord is cut. Where is the weakness?', v: 'j:{"path":"cst"}', o: ['On the right, below the cut', 'On the left, below the cut', 'In both arms only', 'In the face'], a: 'On the right, below the cut', w: 'The tract has already crossed, higher up in the medulla.'},
]}]});
