# HANDOFF: Neuro study

**For any Claude picking this up.** The owner will say **"run next prompt"**. Then:

1. `git pull --rebase`. Read this file, then only the docs your prompt names.
2. In the table (section 4), finish any `PARTIAL` row first. Otherwise take the first `TODO`.
3. Set it to `IN PROGRESS (date)`, commit and push **before** working, so two sessions never take the same prompt.
4. Do that one prompt, following sections 2 and 3.
5. Test, build, commit, push, check it is live. Set the row to `DONE` with one line: what was made, what was skipped, commit.
6. Tell the owner in 2 or 3 simple lines what is new and what the next prompt is. **One prompt per run** unless asked for more.

If the usage limit is close: commit what builds, set `PARTIAL: what is left`, push, stop. Never continue on paid extra usage. Do not start helper agents unless the owner says so.

## 1. What this is

A static neurology learning site for a 4th-year medical student: 18 courses with 190 lectures (one is the 4th year tab with 710 exam questions), hands-on tools, search, works offline as an app.
Live: https://mohammed-t-alqarni.github.io/neuro-study/ (GitHub Pages, branch `main`, root). No build step except `node build-offline.js`.

| File | What it does |
|---|---|
| `ui.js`, `ui.css` | Header, menu, Back button (`NSBack`), search button, laser pointer, shared look |
| `course.html`, `course.js`, `c-*.js` | Lectures. `links.js` = words in the old courses that open something |
| `lab.html`, `lab.js`, `l-*.js` | Shared tools for the ten newer courses |
| `c-y4.js`, `qbank.js`, `teach.js`, `data/y4/`, `img/y4/` | The 4th year tab: lectures, exam questions, Teach mode (section 6d) |
| `peek.js` | Slide-over panel that opens a picture, scan or tool beside the text |
| `tut.js`, `tut.css`, `tut.html`, `t-*.js`, `data/tut/`, `data/voice/` | Step-by-step tutorials: player, page, steps of each part, scans, recorded voice. Which course opens which parts: `TUTS` in `ui.js`. Sources: `docs/TUT_SOURCES.md`. Tests: `tools/check_tut.js`, `tools/test_tut.py`; look at every step: `tools/tut_shots.py`. After any text change run `node tools/voice.js > /tmp/voice.json` and `python3 tools/voice.py /tmp/voice.json` (records only what is new) |
| `paper.js`, `paper.css`, `lib/freehand.js` | Slide-over paper for drawn notes (button beside the laser, or P). Test: `tools/test_paper.py` |
| `search.js`, `build-search.js`, `search-data.js` | Search. The data file is generated: never edit it |
| `osce.html`, `osce.css`, `osce.js`, `o-*.js` | NeurOSCE: the page, then one content file per part |
| `study.js`, `review.js`, `pwa.js`, `sw.js`, `files.json` | Progress, review cards, app and offline. `files.json` and the version in `sw.js` are generated |
| `figs.js`, `img/co/` | Published pictures with credits |
| `docs/` | Guides and sources. `tools/` = tests. Neither is part of the site |

## 2. The owner's rules

- **English only.** Simple, short sentences. No hype.
- **Only real, openly licensed pictures, scans, recordings and data, with credit.** Never draw anatomy, never invent figures or numbers. Practice patients may be invented and must be called practice cases.
- **Look:** plain dark black and grey, white text and headers, only small green accents. **No gold, no gradients.** Use the variables in `ui.css`.
- On iPad (landscape 1148x802) the picture or video stays **beside** the text on the right and does not scroll away. On a phone (390 wide) it goes above the text.
- Feels smooth like a game, but has no points, badges or streaks.
- Back always undoes the last step. The laser shows only while pressing. Tapping must not select text.
- Every medical fact needs a source. Say what is uncertain. No neurologist has reviewed the site: do not claim it.
- Some data is non-commercial (CC BY-NC-SA), so the site must stay free.
- The OSCE repo is for checking only: never copy it over or change it.
- Never touch accounts or other repos. No secrets or personal data in the repo: it is public.

## 3. Work, test, publish

```
python3 -m http.server 8765            # from the repo root, in the background
node tools/check.js headache           # one of the ten newer courses
node tools/test_links.js               # links of the older courses
python3 tools/test_search.py           # search at three sizes
python3 tools/test_back.py             # Back button journeys
python3 tools/test_tools.py http://localhost:8765/ 390 844 headache
python3 tools/test_osce.py /tmp/s      # NeurOSCE: all addresses, videos, ticks, Back, two sizes; pictures in /tmp/s
python3 tools/test_y4.py 1 12           # 4th year tab: questions, Teach mode of these lectures (no number = all 19, about 10 minutes)
python3 tools/test_offline.py          # save everything, cut the server, use the site
node build-offline.js                  # ALWAYS last, before every commit
git add -A && git commit -m "..." && git push
```

The page tests need Python Playwright and Chrome at `/usr/bin/google-chrome` (change `executable_path` if yours is elsewhere). They were moved here from another folder and all were rerun after the move. After a push, wait until the live `sw.js` shows the new `VERSION`. The offline helper only runs on `https` or `localhost`, not on `127.0.0.1`.

## 4. Progress

| # | Prompt | Status |
|---|---|---|
| N0 | Find content, write the plan | **DONE** 31 Dec 2026. `docs/neurosce/SOURCES.md` |
| N1 | Search the whole site | **DONE** 31 Dec 2026, live, e41d4a8 |
| N2 | NeurOSCE page and first station (upper limb) | **DONE** 31 Dec 2026, live, 84a95a8. Page with four tabs; upper limb in 14 steps, 57 checklist points, 32 videos. No open clip of a positive Hoffmann sign found. Not in search or on the home page yet (N11) |
| N3 | Exams: lower limb, cranial nerves, speech and higher functions, gait | **DONE** 31 Dec 2026, live, a94ddda. In `o-ex2.js`: lower limb 13 steps, cranial nerves 13, speech and higher functions 12, gait 10. Start times checked on screen |
| N4 | Exams: cerebellar, Parkinson, neck stiffness, unconscious patient | **DONE** 31 Dec 2026, live, e2a8fd0. In `o-ex3.js`: cerebellar 10 steps, Parkinson 9, neck stiffness 8, unconscious 8. No open patient clips of bradykinesia, neck stiffness or coma signs were found, and the steps say so |
| N5 | Exams: back and nerve roots, hand nerves, dizziness, eyes | **DONE** 31 Dec 2026, live, 4b87325. In `o-ex4.js`: back 9 steps, hand nerves 8, dizziness 8, eyes 8. All 13 stations are ready. Dizziness uses the clips in `data/lab`, which work offline |
| N6 | Signs library: normal beside abnormal | **DONE** 31 Dec 2026, live, 2d8e156. `o-sg.js`: 65 signs in 11 groups, 19 with accuracy numbers from `SOURCES.md`, linked from the exam steps. 14 have no normal clip beside them |
| N7 | History: general structure, headache, weakness, seizure or blackout | **DONE** 31 Dec 2026, live, cfd0325. `o-hx.js`: general structure, headache (6 diseases), weakness (5), seizure or blackout (4) |
| N8 | History: dizziness, numbness, vision loss, double vision | **DONE** 31 Dec 2026, live, 561b668. `o-hx2.js`: dizziness, numbness, loss of vision, double vision, 4 diseases each |
| N9 | History: tremor, memory loss, back pain with leg symptoms, head injury, fever with confusion | **DONE** 31 Dec 2026, live, a136f12. `o-hx3.js`: tremor, memory loss, back pain with leg symptoms, head injury, fever with confusion, 4 each. All 12 complaints are ready |
| N10 | Practice station | DONE. `o-pr.js` (14 invented patients: 9 history, 5 examination; two shared question lists), practice mode in `osce.js`. 5123ba5 |
| N11 | Join it to the site: search, home, backup, full test | DONE. Home card and menu, search group, "At the bedside" in 62 lectures, backup, all tests of section 3 good. 3d0dd76 |
| N12 | Independent fact check | DONE by a separate agent (AI, not a neurologist): 28 corrections. The list, what was checked at a source and what was not: `docs/neurosce/FACT_CHECK.md` |
| C1 | Consciousness course, module 1: Brain networks (lectures 1 to 4) | DONE 1 Jan 2027, 654eb54. Lectures 1 to 4; tools Brain maps (9 real maps, test) and Rhythm meter (7 real EEGs, live spectrum and complexity) |
| C2 | Module 2: States of consciousness (5 to 9) | DONE 1 Jan 2027, c9728d7. Lectures 5 to 9; tools Which state? (CRS-R groups) and Cases (7 invented patients); real propofol spectrogram |
| C3 | Module 3: Measuring the brain (10 to 14) | DONE 1 Jan 2027, 43581ed. Lectures 10 to 14; tool Find the signal (real N400, 200 trials) |
| C4 | Module 4: The mind (15 to 18) | DONE 1 Jan 2027, 1fef281. Lectures 15 to 18; tool On yourself (eight live demonstrations, no stored answers) |
| C5 | Module 5: Awareness experiments (19 to 21) | DONE 1 Jan 2027, 987ffe3. Lectures 19 to 21, patients k8 and k9 |
| C6 | Module 6: Theories (22 to 25), then all tests | DONE 1 Jan 2027, da7a251. Lectures 22 to 26; tool Theories (five theories, ten questions, quiz of 15). All tests of section 3 good |
| C7 | Fact check of the course by a session or agent that wrote none of it (ask the owner before starting an agent) | TODO |
| F1 | Neuroscience course, module 1: The neuron in depth (lectures 1 to 4) | DONE 1 Jan 2027, 76b6cfb. Lectures 1 to 4; Voltage lab, Spike lab, Real neurons, Synapse lab |
| F2 | Module 2: Brain chemistry (5 to 8) | DONE 1 Jan 2027, d739cd6. Lectures 5 to 8; Dose lab |
| F3 | Module 3: Support and growth (9 to 11) | DONE 1 Jan 2027, 89b5f8a. Lectures 9 to 11 |
| F4 | Module 4: Sensing (12 to 15) | DONE 1 Jan 2027, c07d65d. Lectures 12 to 15; tool Find the field |
| F5 | Module 5: Moving (16 to 18) | DONE 1 Jan 2027, ad5f4de. Lectures 16 to 18; tool Learn a movement (own error, nothing stored) |
| F6 | Module 6: Learning, feeling, thinking (19 to 24) | DONE 1 Jan 2027, b7f8a3a. Lectures 19 to 24; Place cells (real rat, decoder) and Reward lab |
| F7 | Module 7: How we know (25 to 26), then all tests | DONE 1 Jan 2027, 797f174. Lectures 25 and 26, cases k1 to k7. All tests of section 3 good |
| F8 | Fact check by a session or agent that wrote none of it (ask the owner first) | TODO |
| Y0 | 4th year tab: question player, Teach mode, questions copied in (section 6d) | DONE 1 Jan 2027. Tab live with 710 questions in 19 lectures, Teach mode, Scans and tools page, lecture 1 |
| Y1 | 4th year, Neurology (lectures 1 to 9) | DONE 1 Jan 2027. Lectures 1 to 9, each with Teach mode points and the exam table at the end |
| Y2 | 4th year, Neurosurgery (10 to 14) | DONE 1 Jan 2027. Lectures 10 to 14 |
| Y3 | 4th year, CNS pathology (15 to 17) and CNS imaging (18 to 19) | DONE 1 Jan 2027. Lectures 15 to 19 |
| Y4 | 4th year: independent fact check (the owner allowed agents), then all tests | DONE 1 Jan 2027 by three separate agents (AI, not doctors): docs/y4-SOURCES.md. All tests of section 3 good |
| T0 | Slide-over paper for drawn notes (section 6e) | DONE 1 Jan 2027. Pen, highlighter, eraser, straight line, pages, half or full, left or right, one note per lecture, list, picture export, in the progress file |
| T1 | Tutorial player and the three basics: MRI, CT, EEG | DONE 1 Jan 2027. Every step looked at on a picture; `tools/test_tut.py` OK; no neurologist has reviewed it |
| T2 | Course parts: MS, stroke, epilepsy, head injury | DONE 1 Jan 2027. Every step looked at on a picture; `tools/test_tut.py` OK; no neurologist has reviewed it |
| T3 | Course parts: tumours, infections, cord, headache, dementia, movement | DONE 1 Jan 2027. Every step looked at on a picture; `tools/test_tut.py` OK; no neurologist has reviewed it |
| T4 | Course parts: nerves, sleep, vertigo, anatomy, neuroscience, consciousness; 4th year and search links | DONE 1 Jan 2027. Every step looked at on a picture; `tools/test_tut.py` OK; no neurologist has reviewed it |
| T5 | Recorded voice for every step, all tests, check by eye | DONE 1 Jan 2027. 549 sentences recorded (Kokoro, 19 MB) and compared with the text by a speech recogniser; all tests in section 3 OK; every step looked at. Not tested on a real iPad; no neurologist has reviewed it |

Ideas after that (ask the owner first): mixed cases from all courses with the course hidden; fix quiz questions where the right answer is the longest; start from a symptom; timed scan reading; a course on eyes and neurology; a course on coma.

## 5. NeurOSCE: the plan the owner approved

A new tab for clinical skills with four parts. **Examination and signs first, then History, then Practice.** Each part goes live before the next starts.

1. **History.** A general structure (opening, presenting complaint, presenting illness, past, drugs, family, social, ideas and concerns, summary). Then by complaint, and inside each complaint by disease: what to ask, why, the answer that fits, red flags, how to present it in 30 seconds.
2. **Examination.** One station per exam. Each step: the video starting at that step, how to do it, what to say to the patient.
3. **Signs.** What a positive sign means: normal clip beside abnormal clip, where the lesion is, causes, common mistakes, link to the 3D tract, and how much to trust it, only where a study exists.
4. **Practice.** A timer, a patient who answers, then a checklist of what was missed, then findings, site of the lesion and diagnosis.

### Files and data shape (keep to this so every session fits together)

- `osce.html`, `osce.css`, `osce.js`: the page. Addresses: `#exam`, `#exam/ul/drift`, `#signs`, `#signs/drift`, `#history`, `#history/headache/migraine`, `#practice`, `#practice/p1`. Each step has its own address, so Back works by itself.
- `o-ex.js` exams, `o-sg.js` signs, `o-hx.js` histories, `o-pr.js` practice. Each fills `window.OSC = window.OSC || {}`.

```js
// clip: YouTube {y:'4uAAjYzi7SY', t:47, ch:'Geeky Medics', n:'Pronator drift'}
//       Utah    {k:'0_bcb3hac4', n:'Drift in a patient', w:'what to watch'}
//       local   {f:'data/lab/vt_dh-film.mp4', n:'...', cr:'credit'}
OSC.ex = [{id:'ul', n:'Upper limb', time:8, door:'the task on the door', came:['216'], kit:['hammer'],
  watch:[/* whole-exam clips */],
  steps:[{id:'drift', ph:'Inspection', t:'Pronator drift', do:'...', say:'words to the patient', ok:'normal finding',
    pos:[['what you see','what it means']], tip:'common mistake', stop:'safety', sg:['drift'], v:[/* clips */]}],
  fin:{norm:'how to present a normal exam', abn:'how to present an abnormal one'}, ask:[['examiner question','answer']], miss:['...'], src:['...']}];
OSC.sg = [{id:'drift', g:'Motor', n:'Pronator drift', norm:[/* clips */], abn:[/* clips */], see:'...', site:'...',
  why:['causes'], trap:'...', ev:{t:'numbers in plain words', r:'source', u:'https://doi.org/...'}, go:[['Corticospinal tract','anat.html#paths/cst']]}];
OSC.hx = [{id:'headache', n:'Headache', first:'opening question', core:[['question','why']], red:[['red flag','think of']], v:[],
  dz:[{id:'migraine', n:'Migraine', ask:[['question','why','the answer that fits']], not:'what argues against it', next:'first tests and treatment', say:'30-second presentation', go:[['Lecture','course.html#headache/2']]}]}];
OSC.pr = [{id:'p1', kind:'hx', n:'neutral name', door:'...', who:'...', open:'first words', ans:{onset:'what the patient answers'},
  check:[['onset','why it matters']], dx:'...', site:'...', model:'model presentation', ask:[['examiner question','answer','source title','source address']], go:[['Lecture','course.html#...']]}];
```

Added in N2 (use the same in every station):

- Clip: `p:1` = shows a positive sign, so it goes under "What positive looks like". `w` = what to watch. `cr` = extra credit.
- Step: `c` short name for the row, `ck` checklist items (**ticks are saved by place: add new items at the end**), `tb` a table `{h, r}`, `go` links to this site `[[name, address]]`, `nov` why there is no positive clip, `more` a folded note.
- Station: `idea` one short paragraph, `fin.tb` and `fin.note`, `src` as `[[title, address]]`. `OSC.next` in `o-ex.js` lists the stations not made yet: take a name out when its station is ready.
- Extra addresses: `#exam/ul/check` (full checklist) and `#exam/ul/present`. Ticks: `ns:osce` = `{t: {'ul/drift/0': 1}}`.
- `osce.js` draws everything from the data. Stations: `o-ex.js` (upper limb, shared helpers `OSC.mk`), `o-ex2.js`, `o-ex3.js`, `o-ex4.js`. Signs: `o-sg.js`.
- Clips: `mk.y` YouTube, `mk.k` Utah, `mk.f` a clip in this repo (needs a `.webp` with the same name), `mk.i` a picture from `figs.js`. In exam steps the word `'pos'` before the name marks a positive sign.
- Signs also have `ex: ['ul/drift']`: the exam step then shows a link to the sign by itself.
- Some Utah clips are **sound only** (0_an3badbd, 0_ly8fd17c, 0_hthf0ng3, 0_ibqx7ar6). Say so.
- Histories: `o-hx.js` (also `OSC.gen`, the general structure at `#history/general`), `o-hx2.js`, `o-hx3.js`. Ticks for core questions: `hx/<id>/<n>`.
- Practice: `OSC.bank.hx` and `OSC.bank.ex` in `o-pr.js` are the **same lists for every patient**, so the list gives no hint. A key that is missing in `ans` gets "No, nothing like that." or "Normal." `check` is in order of importance. Saved in `ns:osce` as `p: {p1: {m: missed, of: all}}`.
- Joined in N11: `BED` at the top of `links.js` puts "At the bedside" at the end of 62 lectures (`address=label; ...`); search takes everything from `o-*.js` by itself (`build-search.js`, group "Clinical skills"); the four numbers on the home card are written by hand and checked by `test_osce.py`.
- 31 Dec 2026: all 54 YouTube, 135 Utah and 13 local clips were checked in a real browser. Utah had deleted one (0_93sz5kjj, normal acuity); it was taken out. The others exist.
- Real playback can only be checked in a real browser: the test uses stand-ins for the video sites.

3D and pathway addresses that work: see the `s` list in `search-data.js`.

## 6. The prompts

**N2. Page and first station.** Read `docs/neurosce/SOURCES.md`. Make `osce.html/.css/.js` with four tabs (parts that are empty say "Coming next"). In `ui.js` add the page to `MODS` and `TABS`; note that the header adds a "Course" link to every page with tabs, so skip it here. Station screen: steps in a row at the top, text on the left, video fixed on the right with buttons "How to do it" and "What positive looks like". Two views: step by step, and full checklist with ticks saved in `localStorage` under `ns:osce`. A video loads only when tapped; when offline show "This video needs internet". First check that a Utah clip plays through its embed address. Write one full station: **upper limb** (inspection, drift, tone, power by root, reflexes with Hoffmann, sensation, coordination, Spurling). Compare with `nr-ex-ul` in the OSCE repo so nothing that is marked is missing. Test at 1148x802 and 390x844.

**N3. Four exams.** Lower limb, cranial nerves I to XII, speech and higher functions, gait. Same shape. Compare with `nr-ex-ll`, `nr-ex-cn`, `nr-ex-speech`, `nr-ex-gait`.

**N4. Four exams.** Cerebellar (came in 220 and 221: include gait, balance, speech, nystagmus), Parkinson, neck stiffness, unconscious patient (GCS, pupils, eye movements, motor response, breathing). Check embedding of the videos marked "not checked".

**N5. Four exams.** Back and nerve roots (straight leg raise, crossed, slump, femoral stretch, perianal sensation), hand nerves, dizziness (HINTS only when dizziness is constant and present now; Dix-Hallpike only when it comes in attacks), eyes (acuity, fields, pupils, movements, fundus).

**N6. Signs.** About 45 signs in groups: eyes, face and throat, motor, reflexes, sensation, coordination, gait, higher functions, neck, roots, dizziness. Pick clips by reading `utah-clips.json`. Accuracy numbers only from the table in `SOURCES.md` or a new source you read. Link signs from the exam steps (`sg`).

**N7, N8, N9. Histories.** Read the matching lectures first (`c-headache.js` and so on) and stay consistent with them. Per complaint: opening question, core questions with the reason, red flags, then 3 or 4 diseases each. Compare N7 and back pain with `90-neuro-hx.js`. Guidelines for red flags and first treatment.

**N10. Practice.** About 12 new practice patients, history and exam, covering the complaints above. The patient answers only what is asked. Timer 8 minutes, can be switched off. Then self-marking checklist, missed items first, model presentation, two examiner questions (tests, management). Do not copy the patients from the OSCE repo.

**N11. Join it up.** Add stations, signs and histories to `build-search.js` (group "Clinical skills"). Big card near the top of the home page, link in the home menu. Add `ns:osce` to `KEYS` in `study.js`. Link signs from the lectures where it helps. Run all tests in section 3, including Back and offline.

**N12. Fact check.** Use a fresh session that wrote none of it. Follow `docs/CHECK_GUIDE.md` for everything in `o-*.js`: sides, roots, nerves, numbers, drugs, that each video shows what the text says. Correct mistakes and list them here.

## 6b. Consciousness course (owner's goal: a good understanding of the neuroscience of consciousness)

The owner approved this list on 1 Jan 2027 and wants **all modules built one after another without asking**, each live before the next.
Course key `consc`, files `c-consc.js` and `l-consc.js`, picture prefix `cs-`. It is one course with six units that grows. In `NEWC` (`ui.js`) raise the lecture number with each module.

1. **Brain networks:** 1 arousal systems; 2 thalamus and cortex; 3 brain rhythms; 4 plasticity and large networks.
2. **States:** 5 wakefulness and awareness; 6 sleep and dreams; 7 anaesthesia; 8 disorders of consciousness and hidden awareness; 9 seizures and psychedelics.
3. **Measuring:** 10 EEG power and connectivity; 11 evoked potentials; 12 microstates; 13 fMRI and PET; 14 TMS-EEG and complexity.
4. **The mind:** 15 perception; 16 attention against awareness; 17 memory; 18 the self.
5. **Awareness experiments:** 19 masking and rivalry; 20 blindsight and neglect; 21 split brain and reports.
6. **Theories:** 22 global workspace; 23 integrated information; 24 higher-order; 25 re-entry and predictive processing; 26 what nobody knows yet (hard problem, animals, machines, how to go on reading).

Tools: `maps`, `waves`, `erp` (real N400), `self` (eight live demonstrations), `theory` (five theories, ten questions, and a quiz), `state`, `cases` (k1 to k9).

Rules for this course: theories are **contested**: say who claims what, the best evidence and the best objection, never a winner. Do not repeat `anat/21`, `epi/5` to `epi/12`, `sleep/1` and `trauma/8`: give one line and link. Numbers come from a paper that was read (at least the abstract); list it in `r`.
Real data used, all from GitHub, because the shell reaches only GitHub and the package registries: see `docs/consc-SOURCES.md`.

## 6c. Neuroscience course (general neuroscience, comes before Consciousness)

The owner approved this outline on 1 Jan 2027 ("Yes start adding them"). Build all modules in order without asking, each live before the next.
Course key `nsci`, files `c-nsci.js` and `l-nsci.js`, picture prefix `nb-`. It stands between the clinical courses and Consciousness. Raise the lecture number in `NEWC` (`ui.js`) and `HC` (`index.html`) with each module.

1. **The neuron in depth:** 1 where the voltage comes from; 2 channels and firing patterns; 3 dendrites; 4 release and receptors.
2. **Brain chemistry:** 5 glutamate and GABA; 6 the modulators; 7 peptides and hormones; 8 how drugs change the brain.
3. **Support and growth:** 9 glia, energy, barrier; 10 how a brain is built; 11 ageing, death and recovery.
4. **Sensing:** 12 coding, receptive fields, maps; 13 vision; 14 hearing and speech sounds; 15 touch, pain, smell, taste.
5. **Moving:** 16 from plan to movement; 17 basal ganglia; 18 cerebellum.
6. **Learning, feeling, thinking:** 19 LTP and LTD; 20 memory systems, place cells; 21 reward and addiction; 22 emotion and stress; 23 language, decisions; 24 clock, hunger, temperature.
7. **How we know:** 25 tools of the laboratory; 26 networks, models, reading a paper.

Main source for text and diagrams: OpenStax, *Introduction to Behavioral Neuroscience* (CC BY-NC-SA 4.0, `github.com/openstax/osbooks-neuroscience`). Take only pictures without another credit in the caption. Write the text new, never copy it. Real recordings: `swharden/pyABF` (patch clamp, MIT) and `nelpy/example-data` (place cells of a rat, MIT). Models must be called models. Tools: `volt`, `spike`, `cells` (3 real neurons), `syn`, `dose`, `rf`, `adapt` (own movements), `place` (real rat, decoder), `reward`, `cases` (k1 to k7). The figures of this course are in their own block in `figs.js` (`/* neuroscience course */`), as for consciousness. Do not repeat the Anatomy course (cells, spike, synapse, tracts) or awareness: one line and a link. Data list: `docs/nsci-SOURCES.md`.

## 6d. The "4th year" tab (approved by the owner on 1 Jan 2027)

The college lectures of Block 3, written new and better, then the exam questions. The owner studies here, then **teaches students from it on video** (Neurology Club), so the way from a sentence to the real scan must be obvious and quick.

- Course key `y4`, files `c-y4.js` and `l-y4.js`. Lectures: **Neurology** 1 headache, 2 peripheral neuropathy, 3 stroke, 4 epilepsy, 5 MS, 6 CNS infection, 7 Parkinson disease, 8 Alzheimer disease and dementia, 9 lumbar puncture. **Neurosurgery** 10 paediatric, 11 spine, 12 head trauma, 13 brain tumours, 14 subarachnoid haemorrhage and vessels. **CNS pathology** 15 trauma, 16 non-neoplastic disease, 17 tumours. **CNS imaging** 18 part 1, 19 part 2. Lectures 7, 8, 9, 13 and 14 have no college slides: they follow the neurosurgery exam blueprint and the questions.
- After each lecture: the questions, always in this order: **AI-made, then Shaikah, then past years**. Made by `tools/y4_questions.js` from a clone of the owner's public repo `Tajmee3at-4th-year` (read only). Output `data/y4/<n>.json` and `img/y4/`. Repeats are removed.
- **Pictures:** the owner confirmed (1 Jan 2027) that the doctors' slide pictures and the exam pictures may be used here. They appear only inside the questions. Lecture pictures stay openly licensed. Never put the slide files, or names of doctors or students, in this repo.
- **Teach mode** (`teach.js`): any lecture as a full-screen talk. Short points on the left, the live scan, tracing or model on the right, one button per thing that can be shown. Lecture parts have `b: ['short point', ...]` for it; without `b` the text itself is shown.
- When the exam key and current guidelines differ, say both. In the questions this is `NOTE` in `tools/y4_questions.js`.
- How to write a lecture: `docs/Y4_GUIDE.md`. What was checked and what is not settled: `docs/y4-SOURCES.md`. `c-y4.js` is edited directly. Checker: `node tools/check.js y4` (also checks every question, picture and link in `data/y4`).
- "See it" buttons after an answer come from rules in `tools/y4_see.js`. Tool addresses can carry a place: `lab.html#trauma/ct/ct434/16/0/1` = slice 16 (from 0), view 0, finding drawn.
- Saved on the device: `ns:y4` = `{question id: option}`. Never change a question id.
- No open picture was found for: craniosynostosis shapes, AVM, cavernoma, moyamoya, ganglioglioma, Negri bodies, red neurons, newborn scalp bleeds. The questions show some of them.

## 6e. Tutorials and the paper (approved by the owner on 1 Jan 2027)

**What he asked for:** a walkthrough beside him, "just like a doctor is walking me through": the real scan or tracing fills the screen, one thing lights up, one short line names it, he presses OK. Every course has one, reached by a **Tutorial** button inside the lecture.

- **Answers he gave:** the tutorials replace the written MRI lectures; after some steps the reader must find the thing himself ("your turn"); a voice button, off at first, with a **good recorded voice, never the browser's voice**; notes are kept by lecture.
- **Basics first:** `mri`, `ct`, `eeg` are shared. Each course joins the basics it needs with its own part, and the reader can skip to the course part. Same basics everywhere, never a second copy.
- **Paper:** slides over from the side, half or full, drawing and not typing. Saved on the device only (IndexedDB), one note per lecture.
- Real pictures and recordings only, as in section 2. Marks on a scan come from a published label map where there is one; otherwise they are placed by hand and checked by eye.

## 7. Known limits

- Tested in Chrome only, never on a real iPad or in Safari.
- Some guidelines were read as abstracts (for example migraine prevention 2026). Saudi rules on brain death and on reporting infections are only partly confirmed.
- The licences of the PAM50 cord template and the stroke artery atlas are not confirmed.
- An older copy of the site exists as a Claude artifact. It is not updated: GitHub is the real one.
