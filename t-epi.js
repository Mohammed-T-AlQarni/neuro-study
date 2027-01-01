/* Tutorial: epilepsy on the EEG. After the EEG basics. Format: see tut.js. Recordings: eeg.js. Sources: docs/TUT_SOURCES.md */
(() => {
const L = ['Fp1-F7', 'F7-T3', 'T3-T5', 'T5-O1'], R = ['Fp2-F8', 'F8-T4', 'T4-T6', 'T6-O2'];
TUT.add('epi', {n: 'Epilepsy on the EEG', d: 'Focal or generalised, the typical patterns, seizures, and the limits of the EEG.', ch: [
{h: 'The big question: focal or generalised?', s: [
  {v: ['eeg:t4/2/6', 'eeg:g3/3/6'], t: 'One place, or both sides at once?', p: 'Left picture: **focal**, only in the right temporal rows. Right picture: **generalised**, in all rows. This decides the type of epilepsy and the drug.'},
  {v: 'eeg:t5/2/6', t: 'Focal, **temporal**: the most common place.', p: 'Typical attacks: a strange feeling in the stomach, staring, chewing, hands that fumble. Ask for an MRI.', m: [['t', 5.15, 5.85, 'Sharp wave', ['F7-T3', 'T3-T5', 'T5-O1']]]},
  {v: 'eeg:occ/2/7', t: 'Focal, **occipital**: at the back.', p: 'Typical attacks start with coloured lights or loss of vision.', m: [['t', 4.95, 5.6, 'Spike and wave', ['T3-T5', 'T5-O1', 'C3-P3', 'P3-O1']]]},
  {ask: 'Tap the epileptic discharge.', v: 'eeg:alt/1/8', hit: [['t', 4.8, 5.4, '']], m: [['t', 4.88, 5.35, 'Sharp wave', L]], w: 'Left temporal. The background is quite normal: a normal rhythm does not exclude epilepsy.', hint: 'Look at the top four rows.'},
  {ask: 'Where is it? Tap the rows that matter.', v: 'eeg:t4/1/8', hit: [['t', 1, 9, '', R]], m: [['t', 4.4, 5.05, 'Sharp wave', R.slice(0, 3)], ['c', R]], w: 'Even numbers and T: the right temporal lobe.', hint: 'Find the wave that stands out. Then read the names of its rows.'},
]},
{h: 'Generalised patterns', s: [
  {v: 'eeg:g3/2/8', t: '**3 per second spike and wave**: absence epilepsy.', p: 'The child stops, stares for some seconds, and goes on as if nothing happened. Breathing fast for 3 minutes can bring it out.', m: [['t', 4.4, 7, 'Spike and wave']]},
  {v: 'eeg:gfr/3/8', t: 'Often you catch only **fragments**.', p: 'Two short discharges on both sides. In a teenager with morning jerks think of **juvenile myoclonic epilepsy**.', m: [['t', 6.2, 6.9, 'One'], ['t', 7.35, 7.95, 'Two']]},
  {v: 'eeg:gslow/0/10', t: '**Slow** spike and wave, below 2.5 per second.', p: 'This is a severe epilepsy of childhood, for example Lennox-Gastaut syndrome: several seizure types and slow development.'},
  {ask: 'Which one is the **slow** pattern? Tap it.', v: ['eeg:g3/4/4', 'eeg:gslow/0/4'], pick: 1, w: 'Count the waves in one second. Below 2.5 is slow.', hint: 'Count how many waves fit into one second.'},
  {v: 'eeg:gsl/3/9', t: '**Sleep** brings discharges out.', p: 'The smooth spindles are normal. The tall sharp waves are not. If the first EEG is normal, ask for one with sleep.', m: [['t', 4.7, 5.9, 'Spindle: normal'], ['t', 9.8, 12, 'Spike and wave']]},
]},
{h: 'Seizures', s: [
  {v: 'eeg:szl/10/20', t: 'A focal seizure **begins in one place**.', p: 'A woman of 34 with left temporal epilepsy. Watch the top four rows.', m: [['c', L]]},
  {v: 'eeg:szl/28/20', t: 'The rhythm gets larger, then slower.', p: 'This change over time is called **evolution**. It makes a seizure.', m: [['c', L]]},
  {ask: 'On which side is this seizure?', v: 'eeg:szr/24/20', o: ['Right temporal', 'Left temporal', 'Both sides from the start', 'This is only muscle'], a: 'Right temporal', w: 'The rhythm builds in Fp2-F8 and F8-T4.', m: [['c', R]]},
  {v: 'eeg:seizure/15/25', t: 'Another one, in a child: it starts on one side and **spreads**.', p: 'From here it can become a convulsion on both sides.'},
  {t: '**Five minutes** of convulsion is status epilepticus.', p: 'Do not wait for the EEG. Treat now. The EEG matters later: if the patient does not wake up, a seizure may go on without movement.'},
]},
{h: 'The limits', s: [
  {v: 'eeg:closed/0/10', t: 'A normal EEG does not exclude epilepsy.', p: 'About half of the first recordings of people with epilepsy are normal. A second one, with sleep, finds more.'},
  {t: 'And spikes do not prove that an attack was epileptic.', p: 'A few healthy people have them too. Always start with the **story of a witness**.'},
  {ask: 'A man fainted once at a funeral. He was pale and woke up in 20 seconds. Do you order an EEG?', o: ['No, this is a faint; do an ECG', 'Yes, for everybody who falls', 'Yes, to exclude epilepsy', 'Yes, and start a drug'], a: 'No, this is a faint; do an ECG', w: 'The story is clear. An EEG can only confuse here. The heart must be checked.'},
]}]});
})();
