# Consciousness course: data and how it was made

The shell of the session reached only GitHub and the package registries, so no new pictures from papers were added. Everything new is drawn from open data. Nothing is invented.

| Files | Made from | Licence |
|---|---|---|
| `data/lab/cs_{vacht,nat,h3,sert,d2,gaba,nmda,ht2a}_{ax,sag}.webp` | Group average PET maps, github.com/netneurolab/hansen_receptors (Hansen et al. 2022). Resampled to 1 mm, drawn over the ICBM 2009a T1 (from the nilearn package). Colour starts at 12% of the top value (about the 99.5th percentile of the brain). 24 slices. Axial: patient's left is on the right | CC BY-NC-SA 4.0 |
| `data/lab/cs_nets_{ax,sag}.webp` | Schaefer 2018, 400 parcels, 7 networks, github.com/ThomasYeoLab/CBIG | MIT |
| `img/co/cs-conn.webp` | `schaefer_400_mean_connectivity_matrix.csv`, github.com/MICA-MNI/BrainSpace, sorted by network | BSD 3-Clause |
| `img/co/cs-night.webp` | `data_full_6hrs_100Hz` and its stages, github.com/raphaelvallat/yasa (tag v0.6.0), channel Cz, 30 s windows | BSD 3-Clause |
| `img/co/cs-prop.webp` | `propofol_group_median_db_spectrogram.npy`, github.com/jamie-neuroscience/Multitaper-Sleep-and-Propofol-LoC, Zenodo 10.5281/zenodo.16919355 (10 volunteers, zero = last answer). The sleep-onset file in the same place was not used: its baseline is distorted by blinks | CC BY 4.0 |
| `data/lab/cs_n400.json`, `img/co/cs-n400.webp` | `posthoc/subject04-epo.fif`, github.com/wmvanvliet/neuroscience_tutorials: 200 trials (100 related, 100 unrelated Dutch word pairs), electrode Pz, 50 samples per second | BSD 2-Clause |
| `img/co/cs-micro.webp` | `data/eeg_microstates.json` of this site (PhysioNet Motor Movement/Imagery) | ODC-BY 1.0 |
| Rhythm meter | The EEG files already in `data/eeg` | see `eeg.js` |

Rhythm meter: one bipolar pair, 0.5 to 30 Hz, resampled to 128 per second, 8 s. Complexity = Lempel-Ziv phrases of the signal cut at its mean, divided by the mean of 6 random orders. Checked in Python: waking about 0.7, REM 0.65, N2 0.66, N3 0.46, spike and wave 0.5.

Looked at and not used: github.com/teijisw/EEG_DataSet (anaesthesia EEG) has no licence.
Pictures are added with a small own block in `figs.js` ("consciousness course"), before the block that `tools/merge.py` writes.

## Try it on yourself (`lab.html#consc/self`)

Eight demonstrations drawn live by `l-consc.js`: blind spot, simultaneous contrast, Troxler fading, motion-induced blindness, Necker cube, backward masking, attentional blink, change blindness. No recordings, no stored answers, nothing copied: simple shapes made by the code. They show an effect in one person; they are not tests. Tested in Chrome only: on a slow screen the 20 ms digit may last one frame longer.

## Theories side by side (`lab.html#consc/theory`)

Short versions written for this site from Seth and Bayne 2022, the Cogitate study 2025 and the papers in lectures 22 to 26. The fifteen quiz sentences are made up for practice and are not quotations.
