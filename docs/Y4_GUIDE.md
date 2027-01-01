# How to write a "4th year" lecture

Plan and owner's rules: `HANDOFF.md`, sections 2 and 6d. Model to copy in shape, length and tone: **lecture 1, `/tmp/y4/01.js`** (later: the first lecture in `c-y4.js`). General markup: `docs/CONTENT_GUIDE.md`.

**Who uses it.** A 4th-year student who studies alone, then **presents the same lecture to students on video** with Teach mode: short points on the left, the real scan on the right. So each step needs something real to look at, one tap away.

**What goes in**
- Everything the college slides teach, reordered so that it makes sense, in new words. Never copy slide sentences. Never name a doctor or student.
- What the exam questions ask (`data/y4/<n>.json`: fields `s` story, `o` options, `a` right one, `k` key point, `w` why). Every fact that a question needs must be in the lecture.
- Facts must agree with the site's checked courses (`c-*.js`): they were checked at sources, so use them first. A new fact that is in neither needs a source: search the web. High risk: doses, limits, contraindications, sides.
- When a slide or an exam key differs from guidelines today: say both, shortly ("Your slides say ... Guidelines today say ...").

**Shape** (`module.exports = {...}` in `/tmp/y4/NN.js`)
```
{t, m: minutes (14 to 20), g: [3 goals], full: [['Stroke course', 'course.html#stroke'], ...1 to 3 deeper pages],
 s: [ 6 to 8 parts: {h, v: main picture, p: `text`, b: [3 to 5 short points], see: [[button name, what opens], ...2 to 6], q (on about half), d (optional)} ],
 k: [4 or 5 take-home lines], x: [3 test questions, short stories], r: [[source, link], ...3 or 4]}
```
- The last part is always `h: 'What the exams ask'`: a table "The story says | The answer is" made from the real questions of this lecture, then one line with the commonest trap.
- 700 to 1300 words in all. Tables of 2 or 3 columns with short cells. At most one "! " box per part.
- `b`: what the presenter says, at most about 15 words each. **Put the marked word in the point where the scan should appear**: `[[word::spec]]`. Teach mode puts it on the stage by itself when that point comes. Use the same specs as in `see`.
- `see`: every button opens the **exact** place: the right slice with the finding drawn, the right nerve, the right second of the EEG. Names in plain words: "Epidural on CT", not "Tool".
- Quiz: the right answer must not be the longest. Options equally specific. Exactly one right.

**What can be opened (spec)**
- `fig:key~caption` a published picture. Keys with captions: `/tmp/cat_figs.txt`. LOOK at the picture (`img/co/key.webp`, Read) before you write a caption about sides, arrows or sequences.
- Scans to scroll: `lab.html#course/tool/item/SLICE/VIEW/1` (slice from 0, view number, 1 = draw the finding). Good slices: `/tmp/cat_slices.txt`. Recordings: `lab.html#move/tremor/pdrest`. All items: `/tmp/cat_lab.txt`.
- `scan:lmca` (also rmca, aca, pca, bipca, lac, pons, cereb) real stroke on DWI. `mri:case2/pv/1` real MS lesion (pv, jc, it, dw). `cmp:pair4/0` old and new MS scan. `eeg:g3` or `eeg:t5/3/6` (key/second/length): keys in `eeg.js`. `msfig:0` to `3`.
- `anat.html#body/...`, `anat.html#paths/cst`, `anat.html#cord/T8`, `anat.html#stem/33/Sp5`, `brain.html#atlas/...`, `periph.html#atlas/Median`, `periph.html#where/root`, `stroke.html#syndromes/latmed`, `epi.html#semio/...`. Working forms: `/tmp/cat_specs.txt` and `links.js`. Use only forms that you find there.
- `osce.html#exam/ul/drift`, `osce.html#signs/iii`, `osce.html#history/headache`: bedside videos and signs (ids in `o-*.js`).
- Main picture `v`: `{f:'key', cap}`, `{lab:'trauma/ct/ct434', s: slice, show: 1, cap}`, `{eeg:'g3', t, win, cap}`, `{g:'vent'}`, `{path:'cst'}`, `{cd:[...]}`, `{cut:['T8','hemi']}` (copy working ones from `/tmp/cat_specs.txt`).

**Language.** Simple exact English, short sentences, one idea each. No hype, no jokes, no em or en dashes. British spelling (haemorrhage, tumour, oedema). Explain a term the first time. Never invent numbers, pictures or patients' data.
