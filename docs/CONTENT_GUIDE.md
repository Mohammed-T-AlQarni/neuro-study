# Round 2: write the tools' content, then the lectures

You write exactly two files in the repo root: `l-<course>.js` (tools) and `c-<course>.js` (lectures). You may add data files `data/lab/<prefix>_*`. Do NOT edit any other file, do not commit or push, do not run build-offline.js. If a shared file seems broken, tell the lead in your reply.
Read first: PLAN.md (your section), your SOURCES.md, and the example course file c-ms.js (style, length, tone: match it) plus the comment block at the top of peek.js (what a tappable word can open) and links.js (examples of links to the 3D brain, slices, cord, pathways, MRI atlas).

## Who reads it
One 4th-year medical student studying alone on an iPad or PC. Simple, exact English; short sentences; one idea at a time; explain a term the first time. No filler, no hype, no em dashes, no jokes, no "Did you know". Say what to do at the bedside. British or international spelling as in the other courses (haemorrhage, tumour, oedema). Use generic adult doses only where a student must know them, and say to check local guidance.
Accuracy is the first rule. Every number, dose, criterion and claim must come from the facts you checked in SOURCES.md; if you need a new fact, check it (WebSearch, WebFetch, paper.py text) and add it to SOURCES.md. Paraphrase; never copy sentences from a source. Do not invent statistics, trials, patients' data or sources. Practice stories are fine (they are labelled as written for practice), but a real scan or recording must never be described as belonging to a made-up patient: in cases say "This is the kind of scan you would see" by using it as a question picture, and describe only what the real picture shows.
Cover what a 4th-year student needs, including red flags, first steps and what not to miss. Where the site already teaches something, give one line and link to it.

## c-<course>.js
```
/* Course: ... */
(window.COURSES = window.COURSES || {}).<course> = {n: 'Full name', short: 'Short name', lead: 'One sentence: how many lectures and what they do.',
note: 'One or two sentences: which guidelines, and that drug use and rules differ by country.',
units: [
{n: 'Understand', d: 'Short line.', l: [
 {t: 'Lecture title', m: 11, g: ['goal', 'goal', 'goal'],
  s: [
   {h: 'Part title', v: {f: 'tb-xxx', cap: 'What the picture really shows, in one sentence.'}, p: `text`, q: {q: 'Question?', o: ['A', 'B', 'C', 'D'], a: 'B', w: 'Why, one or two sentences.'}, d: `optional deeper text`, tool: {n: 'Try it: ...', d: 'What to do there, one sentence.', h: 'lab.html#<course>/<tool>/<item>'}},
  ],
  k: ['take-home', ...3 to 5], x: [three test questions, same shape as q], r: [['Author et al. Short title. Journal year', 'https://doi.org/...'], ...2 to 4]},
```
Units: Understand / Diagnose / Manage (or names that fit your plan). Lecture order as in PLAN.md.
Text markup inside p and d: blank line = new paragraph; lines starting "- " = list; "1. " = numbered list; table rows "| a | b |" with the first row as header, no --- row, 2 or 3 columns, short cells; a line starting "! " = "At the bedside" box (at most one per part, not in every part); **bold** for key terms; no other markup, no HTML, no headings.
Per lecture: 4 to 6 parts, 450 to 900 words in all, a picture (v) on nearly every part (always on the first), a question on about half of the parts, 1 or 2 "tool" buttons where a tool really fits, 3 test questions that need thinking (short vignettes), not recall of trivia. m = honest reading minutes (9 to 14).
Pictures v: {f:'key', cap} your figures; {lab:'<course>/<tool>/<item>', s: slice, v: view number, show: 1, cap:'...'} puts a real scrollable scan, recording or clip right beside the text (use this often where you have data; for a stack, s is the slice counted from 0, show:1 draws the expert outlines); {eeg:'key', t, win, cap}; and the 3D and slice pictures used in other courses (search c-anat.js, c-stroke.js for v: {g:..}, {bs:..}, {cd:..}, {path:..}, {cut:..}; copy a working one only). The caption must say what the picture shows, true to its source.
Tappable words, written straight into the text: [[words::what it opens]] with no bold inside the brackets. 4 to 9 per lecture, only where seeing it helps. Targets: `fig:key~short caption`, `lab.html#<course>/<tool>/<item>`, `eeg:key`, `scan:lmca`, `mri:case2/pv/1`, or any anat.html / brain.html / stroke.html / periph.html / ms.html / epi.html link in the forms you see in links.js. In a table cell they work too.

## l-<course>.js
Look at lab.js (top comments, and the function for each tool type) and at l-trauma.js as an example. Your tool tabs are fixed in ui.js (const NEWC): use exactly those tool keys. If a tool cannot be done honestly with the sources you have, tell the lead.
```
(() => { (window.LAB = window.LAB || {}).<course> = {n: 'Name', short: 'Short', tools: {
  key: {type: 'stack'|'trace'|'pics'|'cases'|'check'|'score'|'custom', t: 'Title', d: 'One sentence.', ...}}}; })();
```
- items (stack, trace, pics): {id, n: name, c: optional short chip name, g: group heading, st: small line under the name, note or w: explanation (2 to 5 short sentences; "- " lists allowed; blank line = paragraph), src (not needed for f pictures), and for the test: a: right answer, o: options (or T.o for all), q: question (default T.q or "What is it?"), qs: a short practice stem}. The name n is hidden in the test, so it may give the answer; options must not be guessable from length.
  - stack: base 'data/lab/xx' with files base_view.webp, N slices, cols, W, H (size of one slice in the units the outlines use), views [['suffix','Name']], start, show (object by slice, or a json file path; polygons {k,p} or boxes [k,x,y,w,h]), kinds {k: ['Name','#colour']}, find: [['what to look at', slice from 0]], side: false when left and right labels make no sense (sagittal).
  - trace: file (json made in round 1, copied to data/lab), rows [{c: 'channel', n: 'ICP', u: 'mmHg', lo: 0, hi: 40, h: relative height, flip, ax: false to hide the numbers}], t, win (seconds), unit 's'|'ms'|'min', mk [[from, to, 'label', row]], lines [[22, 'label', row]].
  - hyp: 'file.json' for a night of sleep. eeg: 'key' for EEG-format files: put them in data/eeg/<key>.json and give the tool R: {key: {n, g, uv, t, win, hl, mk, note, s}} in the same form as R in eeg.js.
  - pics: f: 'key' or v: 'clip.mp4' + poster. compare: true on the tool adds "Side by side" (pair: [id, id] = first two shown).
- cases: [{id, n: title that does not give the diagnosis, who: '34, teacher', s: story, clues: [['Ask or examine this', 'what you find']...4 to 8], q: [{q, o, a, w, f: picture key or tbl: {h: [...], r: [['Test','Result','Normal', 1 if abnormal]]}} ...2 to 4 questions: what is it, what next, what not to do], dx: 'Diagnosis', end: what this case teaches (2 to 4 sentences), f: optional final picture, link: '<course>/<lecture number>'}]. 6 to 10 cases, mixed difficulty, real life in Saudi Arabia (common names or jobs, ages, settings), all invented.
- check: groups [{n, d, one: true for single choice, items: [[key, label, small text]]}], out(S) where S is a Set of ticked keys, returning {lv: 'bad'|'warn'|'ok'|'', h, p, list}. It must follow a published rule exactly; src names it. It is a study aid: say so in d.
- score: parts [{n, o: [[points, label, small]]}], read(total, values), practice: [{s: description, v: [points], w: why}] (8 or more), name, src.
- custom: {render(host, id, helpers)} only if nothing above fits.

## Check before you finish
1. `python3 tools/merge.py` then `node tools/check.js <course>`: fix every error, read every "Look at".
2. Look at it. The site runs at http://localhost:8765 (if it does not answer: `python3 -m http.server 8765 &`). `python3 tools/steps.py <course> FROM TO 1148 802 1500` makes /tmp/s/<course>_steps.jpg (each part of each lecture; do 2 lectures at a time) and `python3 tools/shot.py "<prefix>1|lab.html#<course>/<tool>/<item>|1148|802|0|2500"` makes /tmp/s/<prefix>1.jpg; open them with Read. Check that each picture matches its text and caption, nothing is cut off, and answers make sense. Check one lecture and one tool at 390 844 too.
3. Read your own text once as the student and once as a strict neurologist. Correct what is vague, wrong, repeated or too long.
4. Reply to the lead in under 200 words: what is done, what is weak, any fact you are less than sure of (say which lecture and part).
Machine: 2 cores shared. One browser at a time. Do not start other agents.
