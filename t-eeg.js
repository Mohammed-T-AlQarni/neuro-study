/* Tutorial: how to read an EEG, from zero. Format: see tut.js. Recordings: eeg.js. Sources: docs/TUT_SOURCES.md */
(() => {
const B = ['P7-O1', 'P3-O1', 'P4-O2', 'P8-O2'], F = ['Fp1-F7', 'Fp1-F3', 'Fp2-F4', 'Fp2-F8'], LT = ['Fp1-F7', 'F7-T7', 'T7-P7', 'P7-O1'], LC = ['Fp1-F3', 'F3-C3', 'C3-P3', 'P3-O1'], RC = ['Fp2-F4', 'F4-C4', 'C4-P4', 'P4-O2'], RT = ['Fp2-F8', 'F8-T8', 'T8-P8', 'P8-O2'];
TUT.add('eeg', {n: 'EEG from zero', d: 'Electrodes, the page, normal rhythms, artefacts, the first spike, and an order to read in.', ch: [
{h: 'Where the lines come from', s: [
  {v: 'el:1', t: 'An EEG listens to the brain from **outside**.', p: 'Small metal discs on the skin pick up the voltage of the cortex below. Turn the head with your finger.'},
  {t: 'The letter tells you the **place**.', p: '**F** frontal, **T** temporal, **C** central, **P** parietal, **O** occipital. **Fp** is the very front.'},
  {t: '**Odd** numbers are left. **Even** numbers are right.', p: 'A small **z** means the midline. So T3 is left temporal and O2 is right occipital.'},
  {ask: 'Where is **F8**?', o: ['Right side, front', 'Left side, front', 'Right side, back', 'In the midline'], a: 'Right side, front', w: 'F is frontal and 8 is even, so right. F7 and F8 also see the front of the temporal lobe.'},
  {v: 'eeg:closed/0/4/P3-O1', t: 'One line is the **difference** between two electrodes.', p: 'This line is called P3-O1. It compares P3 with O1. Time runs from left to right.'},
  {t: '**Up means negative.**', p: 'It feels wrong, but it is the rule. If the first electrode is more negative than the second, the line goes up.'},
  {v: 'el:Fp1,F7,T3,T5,O1/chain', t: 'The electrodes are joined in **chains**, from front to back.', p: 'This is the left temporal chain: Fp1, F7, T3, T5, O1. Each line compares one electrode with the next.'},
]},
{h: 'The page', s: [
  {v: 'eeg:closed/0/10', t: 'This is a full page: **10 seconds** of a healthy adult.', p: 'Do not be afraid. There are only four chains and a midline.'},
  {t: 'First four rows: left side, outer chain.', p: 'This is the **left temporal** chain.', m: [['c', LT]]},
  {t: 'Next four: left side, inner chain.', p: 'Then the same two chains on the right. At the bottom there are two rows for the midline.', m: [['c', LC]]},
  {t: 'So you can compare left with right.', p: 'Here are the two temporal chains. They should look alike.', m: [['c', [...LT, ...RT]]]},
  {ask: 'Tap any row of the **right** brain.', hit: [['t', 0, 10, '', [...RC, ...RT]]], m: [['c', [...RC, ...RT]]], w: 'Even numbers: 2, 4, 6, 8. These are the right side.', hint: 'Look for even numbers at the left edge.'},
  {t: 'The small line in the corner is the ruler for height.', p: 'Use plus and minus to make the waves taller or smaller. Check the ruler before you call a wave big.'},
]},
{h: 'Normal rhythms', s: [
  {v: 'eeg:closed/0/10', t: 'Awake, eyes closed: the **alpha rhythm**.', p: 'Regular waves, 8 to 13 in one second, at the **back** of the head. This is the first thing you look for.', m: [['c', B]]},
  {v: 'eeg:closed/2/2/P3-O1', t: 'Count them: here are about **10 waves in one second**.', p: 'Counting the waves in one second gives you the frequency, in hertz.', m: [['t', 2, 3, 'One second']]},
  {v: 'eeg:open/0/10', t: 'Eyes open: the alpha rhythm goes away.', p: 'This is normal. It shows that the brain reacts.', m: [['c', B]]},
  {t: 'Here he **blinks**, and alpha comes back for a moment.', p: 'While the lids are closed, the rhythm returns at once.', m: [['t', 4.15, 4.55, 'Blink', F], ['t', 4.68, 5.25, '      Alpha', B]]},
  {ask: 'In which recording are the eyes **closed**? Tap it.', v: ['eeg:open/6/4/P3-O1+P4-O2', 'eeg:closed/4/4/P3-O1+P4-O2'], pick: 1, w: 'Strong regular waves at the back mean awake with closed eyes.', hint: 'Look for regular waves.'},
  {v: 'eeg:s2/0/12', t: 'Light sleep brings **spindles**.', p: 'A short burst of fast regular waves. It is normal and a sign of stage 2 sleep.', m: [['t', 3.3, 5, 'Spindle']]},
  {v: 'eeg:s2/12/12', t: 'And the **K-complex**: one large slow wave.', p: 'It is normal in sleep as well. Do not call it a spike.', m: [['t', 16.7, 18.8, 'K-complex']]},
  {v: 'eeg:s3/0/10', t: 'Deep sleep: big slow waves, called **delta**.', p: 'Normal in deep sleep. The same picture in an awake adult would mean a sick brain.'},
  {t: 'The four names: delta, theta, alpha, beta.', p: 'From slow to fast: **delta** under 4, **theta** 4 to 8, **alpha** 8 to 13, **beta** over 13 waves per second.'},
  {ask: 'An awake adult shows large delta waves everywhere. This is', o: ['Abnormal: the whole brain is slow', 'Normal at rest', 'A sleep spindle', 'The alpha rhythm'], a: 'Abnormal: the whole brain is slow', w: 'Slow everywhere while awake points to an encephalopathy: drugs, metabolism, infection or another cause.'},
]},
{h: 'Not from the brain', s: [
  {v: 'eeg:open/3/4', t: 'A **blink** is a big dip in the front rows.', p: 'The eye is a small battery. When it moves, the front electrodes see it.', m: [['t', 4.15, 4.55, 'Blink', F]]},
  {v: 'eeg:mus/4/12', t: '**Muscle** is dense, fast fuzz.', p: 'It comes from the jaw and the forehead. It can hide the brain completely.', m: [['t', 7.6, 9.5, 'Muscle', ['F8-T4', 'F7-T3']]]},
  {v: 'eeg:ecg/0/4', t: 'The **heart** can look like small spikes.', p: 'Look at the last row. Each small wave stands exactly above a heartbeat.', m: [['c', ['P3-O1', 'T6-O2', 'ECG']]]},
  {v: 'eeg:pop/2/8', t: 'One **bad electrode** makes a square step.', p: 'You see it only in the two rows that share that electrode, here Cz. The neighbours see nothing.', m: [['t', 5.9, 6.95, 'Bad contact', ['Fz-Cz', 'Cz-Pz']]]},
  {t: 'The rule: **does it make sense on the head?**', p: 'Brain activity spreads to the neighbours and fades slowly. A strange thing in one electrode only is an artefact until proven otherwise.'},
  {ask: 'Tap the **muscle** artefact.', v: 'eeg:mix/3/6', hit: [['t', 4.4, 6.2, '']], m: [['t', 4.5, 6.2, 'Blink and muscle']], w: 'The fast fuzz with a large swing is a movement. The waves after it are different: you learn them next.', hint: 'Look for dense, fast fuzz.'},
]},
{h: 'The first spike', s: [
  {v: 'eeg:t5/2/6', t: 'Something sharp that **stands out**.', p: 'It jumps out of the background, it is pointed, and a slow wave often follows. This is an epileptic discharge.', m: [['t', 5.15, 5.85, 'Sharp wave', ['F7-T3', 'T3-T5', 'T5-O1']]]},
  {v: 'eeg:t5/4.5/2/T3-T5+T5-O1', t: 'Two rows **point at each other**: a phase reversal.', p: 'T3-T5 goes down and T5-O1 goes up. They share T5. So the discharge is biggest at **T5**, left temporal.', m: [['t', 5.15, 5.6, 'Phase reversal']]},
  {t: 'A phase reversal tells you **where**. It does not tell you **what**.', p: 'Normal waves and bad electrodes can reverse too. First decide that it is a spike, then use the reversal to find the place.'},
  {ask: 'Tap the sharp wave.', v: 'eeg:t4/1/8', hit: [['t', 4.35, 5.1, '']], m: [['t', 4.4, 5.05, 'Sharp wave', ['Fp2-F8', 'F8-T4', 'T4-T6']]], w: 'Right temporal chain. The rows turn against each other at **F8**, the front of the right temporal lobe.', hint: 'Search the right temporal rows, near the bottom.'},
  {v: 'eeg:g3/2/8', t: 'This one is everywhere at the same moment: **generalised**.', p: 'Spike and wave, about three in one second, on both sides. It starts and stops suddenly.', m: [['t', 4.4, 7, 'Spike and wave']]},
  {ask: 'Which one is **focal**, from one place only?', v: ['eeg:g3/3/5', 'eeg:occ/3/4'], pick: 1, w: 'It is large only at the left back, in the rows that end at O1. The other one is on both sides at once.', hint: 'Compare the left rows with the right rows.'},
]},
{h: 'A seizure', s: [
  {v: 'eeg:szl/10/20', t: 'A seizure is a rhythm that **grows and changes**.', p: 'Look at the left temporal rows. A rhythm appears, gets larger, then gets slower. Use the slider to go on.', m: [['c', ['Fp1-F7', 'F7-T3', 'T3-T5', 'T5-O1']]]},
  {v: 'eeg:szl/25/20', t: 'Later it is large and regular.', p: 'The key word is **evolution**: change in speed, size or place. An artefact does not evolve like this.', m: [['c', ['Fp1-F7', 'F7-T3', 'T3-T5', 'T5-O1']]]},
  {ask: 'On which side does this seizure start?', o: ['Left', 'Right', 'Both sides at once', 'It cannot be seen'], a: 'Left', w: 'The rhythm is in the odd rows. The right side stays quiet.'},
]},
{h: 'Read it in the same order every time', s: [
  {v: 'eeg:closed/0/10', t: '1. Age, awake or asleep, drugs.', p: 'You cannot judge a rhythm without these. Slow waves can be normal in a child or in sleep.'},
  {t: '2. Is there alpha at the back, and does it react to the eyes?', p: 'In an adult it should reach at least 8 per second.', m: [['c', B]]},
  {t: '3. Left against right.', p: 'Is one side slower, flatter or missing something?'},
  {t: '4. What stands out?', p: 'First ask: blink, muscle, heart or electrode? Only then: spike.'},
  {t: '5. Where is it? One place, or everywhere?', p: 'Use the phase reversal. Then say it in one sentence.'},
  {t: 'A normal EEG does **not** exclude epilepsy.', p: 'One routine recording is normal in about half of the people who have epilepsy. Epilepsy is diagnosed from the story of the attacks.'},
]}]});
})();
