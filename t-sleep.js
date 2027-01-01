/* Tutorial: the sleep study. After the EEG basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('sleep', {n: 'The sleep study', d: 'The stages, a whole night, breathing stops, and muscles that do not sleep.', ch: [
{h: 'What is recorded', s: [
  {v: 'f:sl-psg-setup', t: 'A sleep study records brain, eyes, muscles and breathing **together**.', p: 'Stickers on the head, beside the eyes and on the chin. A tube under the nose, a belt on the chest.', m: [['>', 50, 11, 'Brain', 30], ['>', 50, 39, 'Chin', 20], ['>', 58, 29, 'Airflow', 20], ['>', 60, 65, 'Belt', 20]]},
  {v: 'tr:sleep/stage/w', t: 'One page is **30 seconds**. This is awake.', p: 'Six rows: three for the brain, two for the eyes, one for the chin. Eyes closed: alpha at the back. The chin is tense.', m: [['t', 0, 11, 'Alpha', 2]]},
]},
{h: 'The stages', s: [
  {v: 'tr:sleep/stage/n1', t: '**N1**: alpha goes, the eyes **roll slowly**.', p: 'A person woken now often says: I was not asleep.', m: [['t', 17, 27, 'Slow rolling eyes', 3]]},
  {v: 'tr:sleep/stage/n2', t: '**N2**: a spindle or a K-complex.', p: 'About half of the night is N2.', m: [['t', 3.1, 4.4, 'Spindle', 1], ['t', 11, 12.6, 'K-complex', 1]]},
  {v: 'tr:sleep/stage/n3', t: '**N3**: large slow waves. Deep sleep.', p: 'It is hard to wake the person. Sleepwalking and night terrors start here.'},
  {v: 'tr:sleep/stage/rem', t: '**REM**: eyes jump, brain looks awake, chin is **flat**.', p: 'This is the stage of vivid dreams. The brainstem switches the muscles off.', m: [['t', 15, 16.6, 'Quick eyes', 3], ['t', 22.6, 24.8, 'Again', 3]]},
  {ask: 'Which one is **N3**? Tap it.', v: ['tr:sleep/stage/n3', 'tr:sleep/stage/n2b'], pick: 0, w: 'Large slow waves from start to end.', hint: 'Deep sleep has the largest waves.'},
  {ask: 'Name this stage.', v: 'tr:sleep/stage/remb', o: ['REM', 'N3', 'Awake with closed eyes', 'N2'], a: 'REM', w: 'Quick eye movements, a small fast EEG and a flat chin.', m: [['t', 8, 12.6, 'Quick eyes', 3]]},
]},
{h: 'A whole night', s: [
  {v: 'hyp:sleep/night/ok', t: 'A whole night in one line.', p: 'Awake is at the top, deep sleep at the bottom. The green bars are REM.'},
  {t: 'Deep sleep comes **early**. REM comes **late**.', p: 'The cycle repeats every 90 minutes or so. REM gets longer towards the morning.'},
  {v: 'hyp:sleep/night/narco', t: 'Here REM comes after only **6 minutes**.', p: 'This is **narcolepsy**. Normally it takes an hour or more.'},
  {ask: 'Which night is **healthy**? Tap it.', v: ['hyp:sleep/night/narco', 'hyp:sleep/night/ok'], pick: 1, w: 'Deep sleep first, and REM only after more than an hour.', hint: 'Look where the first green bar stands.'},
]},
{h: 'Breathing stops', s: [
  {v: 'tr:sleep/stage/apn2', t: 'Row 1 is the airflow. Here it is **flat**.', p: 'No air for more than 10 seconds is an **apnoea**.', m: [['t', 44, 79, 'No airflow', 0]]},
  {t: 'But chest and belly still **pull**.', p: 'The person tries to breathe against a closed throat. So it is **obstructive** sleep apnoea.', m: [['t', 44, 79, 'Still pulling', 1], ['t', 44, 79, '', 2]]},
  {t: 'After it, the oxygen **falls**.', p: 'The lowest value comes some seconds after the stop, because blood needs time to travel. The patient snores and is sleepy by day.', m: [['h', 90, '90%', 3]]},
  {ask: 'No airflow and **no** movement of the chest. What is this?', o: ['Central apnoea', 'Obstructive apnoea', 'Snoring', 'Normal deep sleep'], a: 'Central apnoea', w: 'The brain gives no order to breathe. Think of heart failure, opioids or the brainstem.'},
]},
{h: 'Muscles that do not sleep', s: [
  {v: 'tr:sleep/stage/rok', t: 'Healthy REM: eyes jump, chin and leg are **silent**.', p: 'So we do not act out our dreams.', m: [['t', 18.4, 20.8, 'Quick eyes', 1]]},
  {v: 'tr:sleep/stage/rbd1', t: 'Here chin and leg **fire** in REM.', p: 'He shouts and hits in his dreams. This is **REM sleep behaviour disorder**. It can come years before Parkinson disease.', m: [['t', 6.1, 7.4, 'Burst', 2], ['t', 12.6, 14.4, 'Burst', 2], ['t', 8.8, 10.8, 'Burst', 3]]},
  {ask: 'Which one shows the **missing brake**? Tap it.', v: ['tr:sleep/stage/rbd1', 'tr:sleep/stage/rok'], pick: 0, w: 'The chin and the leg are active during REM.', hint: 'Look at the two lowest rows.'},
  {v: 'tr:sleep/stage/plm', t: 'Legs that kick every 20 to 40 seconds.', p: '**Periodic leg movements**. This is a finding, not a disease. Restless legs is what the patient tells you in the evening, while awake.'},
]}]});
