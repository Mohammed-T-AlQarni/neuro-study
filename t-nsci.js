/* Tutorial: how the brain is recorded, from one cell to the whole head. After the EEG basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('nsci', {n: 'Recording the brain', d: 'Read a spike, a firing pattern, a place cell, an averaged wave and a spectrogram.', ch: [
{h: 'One cell', s: [
  {v: 'f:nb-one', t: 'One real **spike** of one nerve cell.', p: 'A glass needle was inside the cell. Time runs to the right, voltage goes up.'},
  {t: 'Look at the scale: 12 **milliseconds**.', p: 'The spike itself lasts about 2 of them. It starts near minus 40, jumps over zero, and falls back.', m: [['>', 37, 8, 'Top of the spike', 20], ['>', 14, 82, 'Start', 120]]},
  {t: 'Up: **sodium** flows in. Down: **potassium** flows out.', p: 'Every spike of this cell has the same size. This is the all-or-nothing rule.', m: [['>', 35, 45, 'Sodium in', 180], ['>', 43.5, 52, 'Potassium out', 10]]},
  {ask: 'A stronger signal reaches the cell. What changes?', o: ['More spikes per second', 'Each spike gets higher', 'Each spike gets longer', 'Nothing'], a: 'More spikes per second', w: 'The size stays the same. The number carries the message.'},
]},
{h: 'The pattern has a meaning', s: [
  {v: 'f:nb-cells', t: 'Two cells, the **same push**.', p: 'The upper one fires a few spikes and slows down. The lower one fires very fast and does not get tired.', m: [['b', 11, 6, 86, 36, 'Slow cell'], ['b', 11, 52, 86, 36, 'Fast cell']]},
  {t: 'Most fast cells are **inhibitory**: they are the brakes.', p: 'They must be quick to keep the others in time. Weak brakes can lead to seizures.'},
  {v: 'f:nb-place', t: 'Three cells of a **rat** that runs on a track.', p: 'Grey is the path. Each dot is a spike. Each cell fires only at **its own place**.', m: [['o', 18, 45, 7, 'Cell A: here']]},
  {ask: 'Which cell fires most in the **middle** of the track?', o: ['Cell B', 'Cell A', 'Cell C', 'All three'], a: 'Cell B', w: 'Its dots lie between 50 and 75 percent of the track. Many such cells together make a map.', m: [['o', 56, 45, 8, 'Cell B']]},
]},
{h: 'Many cells: a wave', s: [
  {v: 'eeg:closed/0/10', t: 'From outside we hear only **millions of cells together**.', p: 'This is the EEG. One cell is far too quiet.'},
  {v: 'f:cs-n400', t: 'A small answer hides in the noise. So we **average**.', p: 'The same kind of event many times, all lined up at zero. The noise goes away and the answer stays.', m: [['>', 27.5, 88, 'The word appears', 120]]},
  {t: 'The green line dips at about 400 ms: the **N400**.', p: 'It is large when a word does not fit. The brain has read the meaning within half a second.', m: [['o', 52, 67, 8, 'N400']]},
  {ask: 'Why do we average many trials?', o: ['To make the noise smaller', 'To make the brain faster', 'To save time', 'To see single spikes'], a: 'To make the noise smaller', w: 'Noise is different each time and cancels out. The answer is the same each time and stays.'},
]},
{h: 'Read a spectrogram', s: [
  {v: 'f:cs-night', t: 'One **night** in colour.', p: 'From left to right: 6 hours. From bottom to top: slow to fast waves. Bright means strong.', m: []},
  {t: 'Bright at the bottom: **deep sleep**.', p: 'Slow waves. Compare it with the line of sleep stages above.', m: [['b', 15, 84, 24, 5, 'Slow waves']]},
  {t: 'The thin band at about 13 per second: **spindles**.', p: 'It belongs to N2. It disappears in REM.', m: [['b', 15, 57, 24, 8, 'Spindles']]},
  {ask: 'In this picture, what does **bright** mean?', o: ['Strong waves of that speed', 'The person is awake', 'More blood', 'A higher temperature'], a: 'Strong waves of that speed', w: 'The colour shows the strength, the height shows the speed.'},
]}]});
