/* Tutorial: the spine and the cord on MRI. After the MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('cordem', {n: 'Spine and cord', d: 'Name the parts, find what presses on the cord, and read a bright cord.', ch: [
{h: 'Name the parts', s: [
  {v: 'L:cordem/spine/normal/t2/7', t: 'The lower spine from the side. The **belly is on the left**.', p: 'This is T2: fluid is bright. The scan is close to normal.'},
  {t: 'The blocks are the **vertebrae**.', p: 'Count them from below. The last block above the sacrum is usually L5.', m: [['vert', 'Vertebrae']]},
  {t: 'Between them lie the **discs**.', p: 'A healthy disc has a bright centre, because it holds water. A worn disc is dark and flat.', m: [['disc', 'Discs']]},
  {t: 'Behind them runs the **canal**, full of bright fluid.', p: 'Follow this bright column from top to bottom. It should never be pinched.', m: [['canal', 'Canal']]},
  {t: 'The grey band in the fluid is the **spinal cord**.', p: 'It ends at about L1 or L2. The end is called the **conus**. Below it, thin threads go on: the **cauda equina**.', m: [['>', 68.5, 12, 'Cord', 160], ['>', 62, 30, 'Cauda equina', 180]], z: [60, 20, 2.1]},
  {v: ['L:cordem/spine/normal/t2/7', 'L:cordem/spine/normal/t1/7'], names: ['T2', 'T1'], t: 'T2 and T1: again, look at the fluid.', p: 'Bright fluid is T2. Dark fluid is T1. On T1 you judge the bone marrow.'},
  {ask: 'Tap a **disc**.', v: 'L:cordem/spine/normal/t2/8', hit: ['disc'], m: [['disc', 'Discs']], w: 'The flat cushion between two vertebrae.', hint: 'It lies between two blocks.'},
]},
{h: 'What presses?', s: [
  {v: 'L:cordem/spine/disc/t2/7', t: 'Follow the bright column. Here it is **pinched**.', p: 'A dark lump comes out of the disc at L4/5: a **disc herniation**.', m: [['o', 55, 71, 9, 'Herniation']], z: [50, 66, 2]},
  {t: 'Ask this patient about bladder, bowel and the saddle area.', p: 'Loss of feeling between the legs or trouble passing urine means **cauda equina syndrome**: an operation as an emergency.'},
  {ask: 'Tap the place where the canal is **narrow**.', v: 'L:cordem/spine/narrow/t2/8', hit: [['o', 54, 66, 11]], z: [50, 58, 1.8], m: [['o', 54, 66, 9, 'Narrow canal']], w: 'Here one vertebra has slipped on the next. Typical: leg pain on walking that gets better on sitting or bending forward.', hint: 'Follow the bright fluid from the top down. Where does it almost stop?'},
  {v: 'f:sc-mscc-sag', t: 'Higher up it is the **cord** itself: a tumour presses on it.', p: 'The bright vertebrae hold metastases. The cord is flat. Back pain at night with weak legs in a cancer patient: **steroid and MRI of the whole spine today**.', m: [['o', 51, 76, 8, 'Tumour in the bone'], ['>', 60, 78, 'Cord pressed flat', 340]]},
  {v: 'f:sc-abscess', t: 'Fever, back pain, weak legs: **epidural abscess**.', p: 'Pus lies in the canal over several levels. All three signs together are rare, so think of it early.', m: [['>', 51, 57, 'Abscess', 180]]},
  {v: 'f:sc-dislocation', t: 'After an accident, look at the **line of the vertebrae** on CT.', p: 'The back edges should form one smooth line. Here there is a step between C5 and C6.', m: [['o', 48, 62, 7, 'Step']]},
]},
{h: 'A bright cord with nothing pressing', s: [
  {v: 'f:sc-ms-cord', t: '**Short** and at the edge: think of MS.', p: 'Less than two vertebrae long, and in one part of the cross-section.', m: [['o', 53, 16, 9, 'Short lesion'], ['o', 50, 78.5, 9, 'One side']]},
  {v: 'f:sc-nmosd', t: '**Long**, over three vertebrae or more: NMOSD or MOGAD.', p: 'Test the antibodies against AQP4 and MOG.', m: [['b', 63, 31, 8, 15, 'Lesion']]},
  {v: 'f:sc-b12-ax', t: 'Bright at the **back** of the cord: vitamin B12.', p: 'The cross-section shows an upside-down V in the dorsal columns. The patient walks badly in the dark. Ask about laughing gas.', m: [['o', 53, 52, 7, 'Dorsal columns']]},
  {v: 'f:sc-infarct-sag', t: 'Sudden, and bright at the **front**: cord infarct.', p: 'The legs became weak within minutes, often with pain in the back. Feeling of position stays.', m: [['>', 45.5, 82, 'Front of the cord', 180]]},
  {ask: 'Weak legs that came within **minutes**. Vibration and position are normal. Which scan fits?', v: ['f:sc-b12-ax', 'f:sc-infarct-sag'], pick: 1, w: 'The artery at the front of the cord feeds the front two thirds. The dorsal columns are spared.', hint: 'Position sense runs at the back of the cord.'},
]},
{h: 'Your order', s: [
  {v: 'L:cordem/spine/normal/t2/7', t: 'Every spine MRI in the same order.', p: '1. Which part of the spine, T1 or T2?\n2. Line of the vertebrae.\n3. Bone marrow: any spot?\n4. The bright column: where is it pinched, and by what?\n5. The cord: any bright area? How long?\n6. Does the **level** fit the signs?'},
  {ask: 'Both legs are weak with brisk reflexes. The lumbar MRI is normal. What next?', o: ['MRI of the thoracic and cervical cord', 'Nothing, the spine is normal', 'X-ray of the hips', 'Repeat the lumbar MRI in a month'], a: 'MRI of the thoracic and cervical cord', w: 'Brisk reflexes mean that the lesion is in the cord or above. The cord ends at L1 or L2, so it is higher.'},
]}]});
