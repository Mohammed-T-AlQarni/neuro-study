# Neuro study

A free study site for neuroanatomy and stroke localization, made for 4th-year medical students and the IAU Neurology Club.

- **Brain study**: a labelled head MRI you can tap (axial, coronal, sagittal and 3D), a "find it" quiz, classic anatomy plates, short system guides and links to the best free brain atlases.
- **Stroke localizer**: arterial territories, brainstem sections and syndromes, 16 patient cases, an exam lab and quick drills.
- **Coming later**: multiple sclerosis and white-matter lesions, and other neurological diseases.

For learning only, not for clinical decisions.

## Run it

It is a plain static site with no build step. Open it through GitHub Pages, or serve the folder locally, for example `python3 -m http.server`, then visit `http://localhost:8000`. Opening `index.html` directly from disk will not load the MRI viewer, because browsers block those file reads.

## Sources and licences

- MRI viewer: [NiiVue](https://github.com/niivue/niivue), BSD 2-clause licence.
- Head MRI: ICBM 2009c nonlinear symmetric template, McConnell Brain Imaging Centre, Montreal Neurological Institute (Fonov et al. 2011), under its copyright notice.
- Region labels: CerebrA atlas, CC0 (Manera et al. 2020).
- Stroke MRI: MNI ICBM152 template; arterial territories from the JHU arterial atlas (Liu et al. 2023, Scientific Data).
- Anatomy plates: Gray's Anatomy of the Human Body (1918), public domain, via Wikimedia Commons. Pons section by Mcstrother after Patrick J. Lynch, CC BY 3.0.
- Text and cases written for this site.
