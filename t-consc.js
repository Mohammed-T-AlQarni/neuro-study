/* Tutorial: states of consciousness on the EEG and on brain maps. After the EEG basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('consc', {n: 'Awake or not', d: 'The EEG of waking, sleep, dreams, anaesthesia and a sick brain, and how to read a brain map.', ch: [
{h: 'Two questions', s: [
  {v: 'j:{"g":"stem"}', t: 'First question: is the brain **awake**?', p: 'The upper brainstem and the thalamus switch it on. Damage here gives coma.'},
  {v: 'j:{"g":"brain"}', t: 'Second question: is there **experience**?', p: 'Seeing, feeling, knowing. For this the cortex must work and its parts must talk to each other. The two can come apart.'},
  {ask: 'The eyes are open and there are times of sleep and waking, but no sign of awareness. What is this state called?', o: ['Unresponsive wakefulness, or vegetative state', 'Coma', 'Brain death', 'Locked-in syndrome'], a: 'Unresponsive wakefulness, or vegetative state', w: 'Awake, without signs of awareness. In coma the eyes stay closed. In locked-in syndrome the person is fully aware but cannot move.'},
]},
{h: 'The EEG of each state', s: [
  {v: 'eeg:open/5/10', t: '**Awake**: small and fast.', p: 'Each part of the brain does its own work. The signal is rich and hard to predict.'},
  {v: 'eeg:s3/0/10', t: '**Deep sleep**: large and slow.', p: 'Millions of cells stop and start together. If you wake a person here, he often reports nothing.'},
  {v: 'eeg:rem/3/15', t: '**REM sleep**: small and fast **again**.', p: 'The body does not answer, but the person dreams. So no answer does not mean no experience.', m: [['t', 4.9, 7.2, 'Eye movements', ['Eyes']]]},
  {ask: 'Which sleeper is most likely **dreaming**? Tap it.', v: ['eeg:s3/0/10', 'eeg:rem/3/10'], pick: 1, w: 'A small fast EEG with quick eyes: REM. Dreams can happen in other stages too, but less often.', hint: 'The dreaming brain looks almost awake.'},
]},
{h: 'Anaesthesia and the sick brain', s: [
  {v: 'f:cs-prop', t: '**Propofol**: what happens when a person stops answering.', p: 'The dashed line is the last answer. Red means stronger than before.', m: [['>', 47, 50, 'Last answer', 180]]},
  {t: 'A strong rhythm of 10 to 15 per second appears.', p: 'The cortex and the thalamus are locked into one simple beat. It is strong, but it carries little.', m: [['b', 47, 42, 35, 20, 'New rhythm']]},
  {v: 'f:dm-triphasic', t: 'In a sick patient: **triphasic waves**.', p: 'Wide waves on both sides in a confused patient. Think of liver, kidney and drugs. It is often reversible.', m: [['b', 40, 8, 24, 70, 'Triphasic waves']]},
  {ask: 'A patient lies still after a seizure and does not wake up. What can only the **EEG** show?', v: 'eeg:szl/28/20', o: ['A seizure that goes on without movement', 'A broken skull', 'The blood sugar', 'The cause of every coma'], a: 'A seizure that goes on without movement', w: 'Nonconvulsive status can look like deep sleep. It can be treated, so ask for an EEG early.'},
]},
{h: 'Read a brain map', s: [
  {v: 'L:consc/maps/nets/ax/12', t: 'Areas with the **same colour** work together at rest.', p: 'They rise and fall at the same time. These are the seven networks of the cortex. Move the slider.'},
  {v: 'L:consc/maps/gaba/ax/12', t: 'Another map: where the **GABA-A receptors** are.', p: 'Bright means many. The whole cortex is bright. Propofol acts here, so it reaches the whole cortex at once.'},
  {v: 'L:consc/maps/ht2a/ax/12', t: 'And the **serotonin 2A receptor**.', p: 'Almost only cortex. Psychedelic drugs act here.'},
  {ask: 'A bright place on a receptor map means', o: ['Many receptors are there', 'The area is active now', 'The area is damaged', 'The person is thinking'], a: 'Many receptors are there', w: 'It is a map of where a drug can act, not a film of thoughts.'},
  {t: 'No map and no wave **proves** consciousness.', p: 'They are hints. Theories disagree about what matters most. The course shows you the evidence for each.'},
]}]});
