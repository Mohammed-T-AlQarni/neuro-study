/* Tutorial: headache, what to look for on the scan and in the eye. After the CT and MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('headache', {n: 'Headache', d: 'When to scan, blood in the cisterns, clots in the veins, and the swollen disc.', ch: [
{h: 'Who needs a scan?', s: [
  {v: 'L:trauma/ct/ct47/brain/11', t: 'Most headaches need **no scan**.', p: 'A typical migraine with a normal examination is diagnosed by listening. A scan is for the **red flags**.'},
  {t: 'The red flags you must ask about.', p: 'Sudden and worst ever. New after 50. Fever or stiff neck. Weakness or confusion. Cancer or HIV. Pregnancy. Worse on lying, coughing or bending. After an injury.'},
  {ask: 'Who needs a scan **today**?', o: ['A man with a headache that reached its worst in one second', 'A student with her usual migraine', 'A man with tight pain after work for years', 'A woman with pain on one side and nausea since school'], a: 'A man with a headache that reached its worst in one second', w: 'A thunderclap headache is a bleed until proven otherwise.'},
]},
{h: 'The thunderclap', s: [
  {v: 'L:trauma/ct/ct47/brain/7', t: 'First the normal star: **dark**.', p: 'You know this cistern from the CT basics.', m: [['o', 50, 43, 11, 'Dark']]},
  {v: 'f:ha-sah', t: 'Now a **subarachnoid haemorrhage**: the star is white.', p: 'Blood also fills the grooves between the lobes. The usual cause is a burst aneurysm.', m: [['o', 24, 46, 8, 'Blood in the cisterns'], ['o', 63, 42, 4, ''], ['o', 88, 42, 4, 'Blood in the fissures']]},
  {t: 'CT is best in the first **6 hours**.', p: 'After that it can miss a bleed. If the story is typical and the CT is clean, do a lumbar puncture and look for yellow fluid, or a CT angiogram.'},
  {ask: 'Which CT shows the bleed? Tap it.', v: ['L:trauma/ct/ct99/brain/6', 'L:trauma/ct/ct378/brain/8'], pick: 1, w: 'The cisterns are white instead of dark.', hint: 'Look at the star in the middle.'},
]},
{h: 'The veins', s: [
  {v: 'f:ha-cord', t: 'A **white sinus** at the back: a clot in the vein.', p: 'CT without contrast. Think of it in a young woman on the pill, in pregnancy, or after birth.', m: [['o', 21, 64, 4, 'Clot'], ['o', 72, 62, 4, 'Clot']]},
  {v: 'f:ha-delta', t: 'With contrast: the **empty delta**.', p: 'The contrast runs around the clot, and the middle stays dark. Treat with heparin, even if there is some blood in the brain.', m: [['o', 21, 57, 4, 'Dark centre'], ['o', 75.5, 77, 4, 'Dark centre']]},
]},
{h: 'The eye shows the pressure', s: [
  {v: 'f:ha-papil', t: 'Look into the eye: a **swollen disc** means high pressure.', p: 'The edge of the disc is blurred, and there are small bleeds like flames. This is papilloedema.', m: [['o', 40, 57, 6, 'Swollen disc'], ['o', 58, 47, 6, 'Swollen disc']]},
  {t: 'Scan first. Then measure the pressure.', p: 'If there is no mass and no clot, and the fluid is normal but the pressure is high: **idiopathic intracranial hypertension**. Vision is at risk.'},
  {v: 'f:ha-sella', t: 'A hint on the MRI: the pituitary is **flat**.', p: 'Long pressure has pressed it against the floor. This is called an empty sella.', m: [['>', 42.5, 62, 'Flat pituitary', 210]]},
  {v: 'f:ha-colloid', t: 'A small white ball that blocks the way: **colloid cyst**.', p: 'The fluid cannot leave the side ventricles. Attacks of headache, and it can kill. Call the neurosurgeon.', m: [['o', 45, 42, 6, 'Colloid cyst']]},
]},
{h: 'Too little pressure', s: [
  {v: 'f:ha-sihdura', t: 'Worse on standing, better on lying: **low pressure**.', p: 'The dura lights up as a smooth line all around the brain. Fluid leaks out somewhere at the spine.', m: [['>', 60, 15, 'Bright dura', 60]]},
  {v: 'f:ha-chiari', t: 'Pain on coughing: look at the **lower edge of the cerebellum**.', p: 'Here it hangs through the opening of the skull. This is a Chiari 1 malformation.', m: [['>', 52, 75, 'Too low', 320]]},
  {ask: 'Headache only when she **stands up**, since yesterday, after a spinal anaesthesia. What is it?', v: 'f:ha-sihdura', o: ['Loss of spinal fluid', 'Brain tumour', 'Migraine', 'High pressure'], a: 'Loss of spinal fluid', w: 'The fluid leaks through the needle hole. Rest and caffeine help first. If not, a blood patch.'},
]}]});
