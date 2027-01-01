/* Tutorial: memory loss on MRI, EEG and PET. After the MRI and EEG basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
(() => {
const O = ['T5-O1', 'P3-O1', 'P4-O2', 'T6-O2'];
TUT.add('dementia', {n: 'Dementia', d: 'What can be cured, where the brain shrinks, slow EEG, and the colour scans.', ch: [
{h: 'First: can it be cured?', s: [
  {v: 'f:dm-csdh', t: 'A man of 58, forgetful for one month. Look at his right side.', p: 'A dark **subdural** presses the brain. An operation can bring him back. This is why everybody with new memory loss gets one scan.', m: [['o', 25, 47, 11, 'Old blood']]},
  {v: 'f:dm-nph', t: 'Big ventricles, small steps, wet, slow: **normal pressure hydrocephalus**.', p: 'The ventricles are much too wide for the grooves. Taking off fluid can improve the walking.', m: [['o', 24, 48, 13, 'Very wide ventricles']]},
  {v: 'f:dm-nphangle', t: 'From the front the angle between the ventricles is **narrow**.', p: 'Here it is 86 degrees. Below about 90 speaks for it. In normal ageing the angle is wider.', m: [['o', 50, 28, 9, 'Narrow angle']]},
]},
{h: 'Where does it shrink?', s: [
  {v: 'hcor/t1/11', t: 'First the healthy picture: full **hippocampi**.', p: 'They sit at the inner edge of each temporal lobe.', m: [['hip', 'Hippocampus']]},
  {v: 'f:dm-mta4', t: 'Here they are almost gone. This is **Alzheimer** pattern.', p: 'Black fluid fills the space around the small hippocampi. This is the highest grade of shrinkage.', m: [['o', 29, 62, 8, 'Small hippocampus'], ['o', 67, 62, 8, 'Small hippocampus']]},
  {ask: 'Which one is **healthy**? Tap it.', v: ['f:dm-mta4', 'f:dm-mta0'], pick: 1, w: 'The hippocampi are full and there is little fluid around them.', hint: 'Less black space around the hippocampus is better.'},
  {v: 'f:dm-ftdmri', t: 'Shrinks at the **front**: frontotemporal dementia.', p: 'Behaviour changes first: no tact, no empathy, sweets all day. Memory can stay good for long.', m: [['o', 21, 20, 8, 'Frontal'], ['o', 75, 20, 10, 'Frontal']]},
  {v: 'f:dm-fazpv', t: 'White matter from grade 1 to grade 3: **small vessels**.', p: 'Much white together with slow thinking and small steps points to vascular dementia. Mixed disease is common in old age.', m: [['o', 82, 45, 14, 'Grade 3']]},
  {ask: 'A man of 60 became rude and eats only sweets. His memory test is almost normal. Where do you expect shrinkage?', v: 'f:dm-ftdmri', o: ['Frontal and temporal lobes', 'Only the hippocampi', 'The cerebellum', 'The brainstem'], a: 'Frontal and temporal lobes', w: 'This is the behavioural type of frontotemporal dementia.'},
]},
{h: 'Blood and ribbons', s: [
  {v: 'f:dm-caa', t: 'Black dots only in the **lobes**: amyloid in the vessels.', p: 'It makes larger bleeds at the surface of the brain. Be careful with blood thinners.', m: [['o', 80, 75, 11, 'Small old bleeds']]},
  {v: 'f:dm-cjdribbon', t: 'Worse from week to week, and a **bright ribbon** of cortex on DWI.', p: 'This is Creutzfeldt-Jakob disease. Jerks and unsteady walking are typical.', m: [['o', 61, 45, 5, 'Bright cortex']]},
]},
{h: 'The EEG in memory loss', s: [
  {v: 'eeg:dementia.eeg.dm-ctrl/4/10', t: 'A healthy older brain: **alpha** at the back.', p: 'Count the marked second: about 10 waves.', m: [['t', 11.8, 12.8, 'About 10', O], ['c', O]]},
  {v: 'eeg:dementia.eeg.dm-ad/0/10', t: 'Alzheimer disease, later: **slow** everywhere.', p: 'Only 5 or 6 uneven waves in one second.', m: [['t', 5.9, 6.9, '5 or 6', O], ['c', O]]},
  {ask: 'Which one is **too slow**? Tap it.', v: ['eeg:dementia.eeg.dm-ctrl/6/4/P3-O1+P4-O2', 'eeg:dementia.eeg.dm-ad/4/4/P3-O1+P4-O2'], pick: 1, w: 'Few large uneven waves instead of a regular rhythm.', hint: 'Count the waves in one second.'},
  {t: 'But an early Alzheimer EEG can be normal.', p: 'The EEG helps most with other questions: is it **delirium**, seizures without movement, or Creutzfeldt-Jakob disease?', v: 'eeg:dementia.eeg.dm-adn/4/10'},
]},
{h: 'Scans in colour', s: [
  {v: 'f:dm-amyloid', t: '**Amyloid PET**: negative above, positive below.', p: 'Below, the whole cortex lights up. It must be proven before the new antibody drugs. A healthy old person can be positive too.', m: [['b', 1, 1, 98, 46, 'Negative'], ['b', 1, 52, 98, 46, 'Positive']]},
  {v: 'f:dm-dat', t: '**Dopamine scan**: two commas are normal.', p: 'If only dots remain, dopamine cells are lost: Parkinson disease or dementia with Lewy bodies. In Alzheimer disease the scan is normal.', m: [['o', 9, 19, 5, 'Two commas'], ['o', 69, 68, 5, 'Two dots']]},
  {ask: 'Sees small children in the room, falls, stiff, good and bad days. Which scan helps most?', v: 'f:dm-dat', o: ['Dopamine scan', 'Amyloid PET', 'Chest X-ray', 'None can help'], a: 'Dopamine scan', w: 'The story is dementia with Lewy bodies. A positive dopamine scan supports it. Avoid old antipsychotic drugs.'},
]}]});
})();
