# Neuro study

A free study site for neuroanatomy and stroke localization, made for 4th-year medical students and the IAU Neurology Club.

- **Courses**: fifteen courses are planned, live ones are on the home page (anatomy and physiology, stroke, multiple sclerosis, epilepsy, peripheral nerve and muscle, then the newer ones listed in `ui.js` under NEWC), from understanding to diagnosis to management. Reading sits beside the matching 3D view, real slice, scan or EEG, with questions, tasks in the tools and a test. Marked words in the text slide the real scan, tracing or model over the page, at the right place; `links.js` lists them and `peek.js` is the panel. Text lives in `c-*.js`.
- **Anatomy and physiology**: a 3D brain, brainstem and spinal cord you can turn and focus on part by part; 45 real stained brainstem slices with outlined nuclei and tracts; the spinal cord level by level with a "cut the cord" simulator; 11 ascending, descending and cranial pathways followed from start to end; a live nerve-cell model; a labelled head MRI; and links to the best free atlases.
- **Stroke localizer**: arterial territories, brainstem sections and syndromes, 16 patient cases, 8 real acute stroke MRIs to read, an exam lab and quick drills.
- **Multiple sclerosis**: real MS MRI with expert-marked lesions coloured by McDonald location, a step-by-step walkthrough of the 2024 McDonald criteria with practice cases, and a guide to MS mimics with a quiz.
- MS also has an old-vs-new scan comparison and a spinal cord and optic nerve section.
- **Peripheral localization**: anterior horn to muscle, root and nerve tables with Gray's plates, 12 cases, NCS and EMG, drills.
- **Newer courses** (`lab.html`, `lab.js`, one `l-<course>.js` with the tools and one `c-<course>.js` with the lectures each): scans to scroll, monitor and nerve recordings, picture tests, cases, checklists and scores. Data: head CT from CQ500 (Chilamkurthy et al., Lancet 2018), CC BY-NC-SA 4.0, with expert boxes from BHX (PhysioNet), CC BY-SA 4.0; intracranial pressure from CHARIS (PhysioNet), ODC-BY 1.0; dementia EEG from OpenNeuro ds004504 (Miltiadous et al. 2023), CC0; EMG from PhysioNet emgdb, ODC-BY 1.0; lumbar MRI from SPIDER (van der Graaf et al. 2024), CC BY 4.0; tremor from PADS (PhysioNet), CC BY-NC-SA 4.0. Neuroscience: diagrams from OpenStax, *Introduction to Behavioral Neuroscience*, CC BY-NC-SA 4.0; cell recordings from pyABF and nelpy example data, MIT (see `docs/nsci-SOURCES.md`). Because of the NC licences this site must stay non-commercial.
- **Epilepsy and EEG**: semiology to lobe and side, an eight-lecture unit on reading EEG, 21 real recordings (normal waking and sleep, artefact, focal and generalised discharges, seizures) with a test mode, syndromes and mimics, EEG microstates.
- **NeurOSCE** (`osce.html`): clinical skills. Examination stations step by step, with the video starting at that step, the words to say, what a positive sign means, a checklist and how to present. 65 signs with normal beside abnormal, histories for 12 complaints, and 14 invented practice patients with a timer and a list of what you missed.
- **My study**: a spaced-repetition review deck of every question you miss, progress, and offline install.
- **Neurology Club**: case of the week and a full-screen group quiz with timer and team scores.

For learning only, not for clinical decisions.

## Run it

It is a plain static site with no build step. Open it through GitHub Pages, or serve the folder locally, for example `python3 -m http.server`, then visit `http://localhost:8000`. Opening `index.html` directly from disk will not load the MRI viewer or EEG, because browsers block those file reads. On GitHub Pages the site can be installed as an app and used offline.

### Install it as an app

- **PC or Mac**: open the site in Chrome or Edge and press the install icon in the address bar.
- **iPad or iPhone**: open it in Safari, tap Share, then Add to Home Screen.
- Then open **My study > App** inside the installed app and press **Save everything** (about 65 MB). After that it works with no internet.
- Progress stays on each device. **My study > Progress** has Export and Import to move it.

### Mouse and laser pointer

The switch at the bottom right turns the mouse into a laser pointer with a short trail, and back. The light shows only while you press and hold. Keys: **L** for the laser, **Esc** for the mouse. It shows only on devices with a mouse, trackpad or pen.

### After changing any file

Run `node build-offline.js` before you commit. It updates `files.json` and the version in `sw.js`, which is how installed apps know there is something new.

The pages ask search engines not to list them (`noindex`).

## Sources and licences

- NeurOSCE videos are played from their owners and are not stored here: Geeky Medics, Physiotutors and Stanford Medicine 25 on YouTube, and the [NeuroLogic Exam](https://neurologicexam.med.utah.edu/), University of Utah, CC BY-NC-SA. They need internet. Each step names its video, and each station lists its sources.
- Brainstem slices: Coulombe V, et al. 2021, CC BY 4.0. Outlines were traced for this site from the labels printed on each plate, so a few structures may be missing one.
- Brainstem photographs: John A. Beal, CC BY 2.5, via Wikimedia Commons.
- Spinal cord MRI and tract atlas: PAM50 template, [Spinal Cord Toolbox](https://spinalcordtoolbox.com) (De Leener et al. 2018). The template's build repository, neuropoly/template, is under the MIT licence; the PAM50 data repository itself states none. Lumbosacral slices: Toossi A, et al. 2021, CC BY 4.0.
- 3D fibre tracts: HCP1065 population tractography atlas (Yeh 2022), CC BY-SA 4.0. The tract data in `data/cns.b64.txt` stays under that licence.
- Course figures: OpenStax Anatomy and Physiology 2e, taken from the edition released under CC BY 4.0 (repository commit b0058a7, 11 March 2026), and open-access journal articles under CC BY 3.0 or 4.0. Each figure shows its source and DOI on the page; the full list is in `figs.js`. Some are cropped.
- Treatment lectures: AHA/ASA guidelines (ischaemic stroke 2026, intracerebral haemorrhage 2022, subarachnoid haemorrhage 2023), 2024 McDonald criteria, ILAE 2025 seizure classification, American Epilepsy Society status epilepticus algorithm, and the 2019 ten-step Guillain-Barré guideline.
- Physiology pictures: OpenStax Anatomy and Physiology, CC BY 4.0; NIMH micrograph, public domain. The nerve-cell model uses the Hodgkin and Huxley 1952 equations.
- 3D engine: [three.js](https://threejs.org), MIT licence. Typeface: Schibsted Grotesk, SIL Open Font License.
- MRI viewer: [NiiVue](https://github.com/niivue/niivue), BSD 2-clause licence.
- Head MRI: ICBM 2009c nonlinear symmetric template, McConnell Brain Imaging Centre, Montreal Neurological Institute (Fonov et al. 2011), under its copyright notice.
- Region labels: CerebrA atlas, CC0 (Manera et al. 2020).
- Stroke MRI: MNI ICBM152 template; arterial territories from the JHU arterial atlas (Liu et al. 2023, Scientific Data).
- Anatomy plates: Gray's Anatomy of the Human Body (1918), public domain, via Wikimedia Commons. Pons section by Mcstrother after Patrick J. Lynch, CC BY 3.0.
- MS MRI: Lesjak Ž, et al. Neuroinformatics 2018;16:51–63 (CC BY), MNI-registered copies from [open_ms_data](https://github.com/muschellij2/open_ms_data). Lesion locations were assigned automatically for this site.
- MS criteria and mimics: Montalban X, et al. Lancet Neurol 2025;24:850–865 (2024 McDonald criteria); Solomon AJ, et al. Lancet Neurol 2023;22:750–768; Wingerchuk DM, et al. Neurology 2015;85:177–189; Banwell B, et al. Lancet Neurol 2023;22:268–282.
- Real acute stroke MRI: Stroke Outcome Optimization Project (SOOP), OpenNeuro ds004889, CC0 (Absher et al., Sci Data 2024). Artery readings are this site's.
- Spinal cord and optic nerve figures: Cacciaguerra L, et al. Front Neurol 2022;13:993645 and Sechi E, et al. Front Neurol 2022;13:885218, both CC BY 4.0.
- EEG: CHB-MIT Scalp EEG Database (Guttag 2010) and EEG Motor Movement/Imagery Dataset (Schalk et al.), PhysioNet, ODC-BY 1.0; read with MNE-Python.
- EEG discharges: VEPISET (Lin N, et al. Sci Data 2025;12:229), CC BY 4.0. Four-second pieces were joined, filtered and cut to 200 samples a second; the discharge labels are the authors'.
- EEG seizures in adults: Siena Scalp EEG Database (Detti P. 2020), PhysioNet, CC BY 4.0. Sleep EEG: CAP Sleep Database (Terzano MG, et al.), PhysioNet, ODC-BY 1.0.
- Normal EEG variants, two figures: Gélisse P, et al. J Neurol 2024;271:3869, CC BY 4.0. Electrode positions: MNE-Python, BSD 3-clause.
- Cerebellar lobules on the 3D model: probabilistic cerebellar atlas (Diedrichsen J, et al. NeuroImage 2009), [cerebellar_atlases](https://github.com/DiedrichsenLab/cerebellar_atlases), CC BY.
- Peripheral nerve plates: Gray's Anatomy (1918) and public-domain derivatives on Wikimedia Commons.
- Text and cases written for this site.
