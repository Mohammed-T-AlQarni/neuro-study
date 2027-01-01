/* Tutorial: reading eye movements in a dizzy patient. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('vertigo', {n: 'Eye movements', d: 'Watch real eyes: ear or brain, the head impulse, position tests and the danger signs.', ch: [
{h: 'How to watch', s: [
  {v: 'c:vertigo/eyes/nl', t: 'The eye drifts slowly and **jumps back fast**. This is nystagmus.', p: 'We name it after the **fast** jump. This patient has a fast jump to the right.'},
  {t: 'The slow drift points to the **weak ear**.', p: 'The fast jump goes away from it. So here the left ear is sick: left vestibular neuritis.'},
  {ask: 'The eyes beat (jump fast) to the **left**, all the time. The ear is the cause. Which ear?', v: 'c:vertigo/eyes/nr', o: ['The right ear', 'The left ear', 'Both ears', 'The eyes'], a: 'The right ear', w: 'The fast jump goes away from the sick ear.'},
  {v: 'c:vertigo/eyes/fre', t: 'If he looks at something, it gets **weaker**.', p: 'Nystagmus from the ear is calmed by looking. So use goggles, or a white sheet of paper in front of the eyes.'},
]},
{h: 'Dizzy for days: HINTS', s: [
  {v: 'c:vertigo/eyes/hitr', t: 'Test 1: the **head impulse**. Turn the head fast while he looks at your nose.', p: 'The eyes slip and then jump back to the nose. This is **abnormal**, and in this patient group that is good news: the ear is the cause.'},
  {v: 'c:vertigo/eyes/hitn', t: 'Here the eyes stay on the target. This is **normal**.', p: 'But he has been dizzy for hours with nystagmus. A normal test then means the ear works, so think of a **stroke**.'},
  {ask: 'Constant vertigo since yesterday, nystagmus, and a **normal** head impulse. What do you fear?', v: 'c:vertigo/eyes/hitn', o: ['A stroke in the cerebellum or brainstem', 'Vestibular neuritis', 'Ear wax', 'Loose ear stones'], a: 'A stroke in the cerebellum or brainstem', w: 'This is the trap: here normal is bad.'},
  {v: 'c:vertigo/eyes/gaze', t: 'Test 2: does the nystagmus **change direction**?', p: 'To the right when he looks right, to the left when he looks left. This is from the **brain**.'},
  {v: 'c:vertigo/eyes/skew', t: 'Test 3: cover one eye, then the other.', p: 'If the eye moves **up or down** when you uncover it, it is a skew deviation: brainstem.'},
  {t: 'One bad sign is enough.', p: 'Normal head impulse, direction that changes, or skew: treat it as a stroke. These tests are only for patients who are dizzy **now and all the time**, with nystagmus.'},
  {v: 'c:vertigo/eyes/trunk', t: 'And one more: can he **sit** and walk?', p: 'If he cannot sit up without help, it is the brain, whatever the eyes show. An early MRI can miss it.'},
]},
{h: 'Dizzy for seconds: position', s: [
  {v: 'c:vertigo/eyes/dh', t: 'Short attacks when he turns in bed: do the **Dix-Hallpike** test.', p: 'Head turned 45 degrees to one side, then quickly down. Watch the eyes for 30 seconds.'},
  {v: 'c:vertigo/eyes/pcl', t: 'The eyes beat **up and turn** towards the lower ear.', p: 'It starts after some seconds and fades within a minute. This is **BPPV**: loose stones in the posterior canal.'},
  {v: 'c:vertigo/eyes/ep', t: 'Treat it at once: the **Epley** manoeuvre.', p: 'You roll the stones out in four positions. Most patients are better after one or two rounds. No scan and no tablets are needed.'},
  {v: 'c:vertigo/eyes/cen', t: 'But if the eyes beat purely **down**: think of the brain.', p: 'Downbeat that lasts, or does not fade, comes from the cerebellum until proven otherwise. Scan it.'},
  {ask: 'Which one is the usual, harmless **BPPV**? Tap it.', v: ['c:vertigo/eyes/cen', 'c:vertigo/eyes/pcr'], pick: 1, w: 'It beats up and turns to the lower ear, and then it fades.', hint: 'Up and turning is the ear. Pure down is the brain.'},
]},
{h: 'Your order', s: [
  {v: 'c:vertigo/eyes/nl', t: 'Ask about **time** first.', p: '1. Seconds, when moving: Dix-Hallpike.\n2. Minutes to hours, again and again: migraine, Meniere, or a small stroke warning.\n3. Days without a stop: HINTS and walking.\n4. New headache, double vision, weak or numb face, cannot sit: stroke.'},
]}]});
