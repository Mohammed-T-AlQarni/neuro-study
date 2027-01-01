# Tutorials: pictures, recordings and facts

The facts in the tutorials are the ones already checked for the courses (see `docs/*-SOURCES.md` and the reading list of each lecture). Extra checks made for the tutorials on 1 Jan 2027:

| Fact | Source |
|---|---|
| MS: lesions in at least 2 of 5 places; the optic nerve is the fifth | Montalban et al., Lancet Neurol 2025;24:850; Saidha et al., Lancet Neurol 2025;24:880 |
| Diffusion MRI changes within minutes; FLAIR usually needs hours (DWI-FLAIR mismatch marks strokes younger than 4.5 h) | Thomalla et al., Lancet Neurol 2011;10:978 (PRE-FLAIR); PMC4811703 |
| A subdural looks like brain on CT at some time between 3 and 21 days, most often in the second week | Radiopaedia, subdural haematoma; J Korean Med Sci 1997;12:353 (density varies much, some older ones are grey as well) |

Simplified on purpose: "white, grey, dark" for the age of a subdural; the limit of 5 mm for midline shift; 90 degrees for the callosal angle; "few and large" against "many and small" in the EMG.
No neurologist or radiologist has reviewed the tutorials.

## Scans made for the tutorials (`tools/tut_scans.py` writes `data/tut/`)

| Stack | What | Source and licence |
|---|---|---|
| `hax`, `hcor`, `hsag`, `mra`, `mratop` | Healthy adult, T1, T2 and artery scan | Chris Rorden, `niivue-images`, CC BY-NC 4.0 |
| outlines on them | CerebrA atlas (Manera et al. 2020, CC0), matched to this brain with ANTs (SyN) from the ICBM 2009c head. Checked by eye on all slices | |
| `max` | Woman, 26, first attack, 0.3 mL of lesions: used as an almost normal FLAIR and contrast scan | open_ms_data patient 29, Lesjak et al. 2018, CC BY |
| `ms1`, `ms2`, `ms3` | MS, four sequences, expert lesions; the place of each lesion is the one of the MS page (software) | open_ms_data patients 2, 9, 1 |
| `pair` | The same MS patient twice, changes marked by experts | open_ms_data, longitudinal, Lesjak et al. 2016, CC BY |
| `st_*` | Fresh strokes, DWI and ADC, expert outlines | SOOP, OpenNeuro ds004889, CC0 |

Everything else (CT, tumours, spine, EEG, EMG, sleep, tremor, eye clips, published pictures) was on the site already; the player shows its credit under the text.
Rings, arrows and boxes that do not come from a dataset were placed by hand and checked by eye on a picture of every step (`tools/tut_shots.py`).

## Voice

Kokoro 82M (hexgrad, Apache 2.0), voice `af_heart`, run here with `kokoro-onnx`. It is a computer voice. The pronunciation of medical words is set in `tools/voice.py` (`SAY`, `FIX`). All 549 recordings were turned back into text with a speech recogniser (Parakeet 0.6B, run here) and compared with the written sentences: 98 percent of the words match, and the rest was read by eye (mostly spelling, such as grey and gray). No person has listened to every sentence.
