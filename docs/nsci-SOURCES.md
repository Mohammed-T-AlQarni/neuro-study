# Sources of the Neuroscience course

| File | From | Licence |
|---|---|---|
| `img/co/nb-*.webp` (diagrams) | OpenStax, *Introduction to Behavioral Neuroscience*, github.com/openstax/osbooks-neuroscience. Only pictures whose caption names no other owner | CC BY-NC-SA 4.0 |
| `data/lab/nb_cells.json`, `nb-cells.webp`, `nb-one.webp`, `img/card_nsci.webp` | `171116sh_0018.abf`, `2019_07_24_0055_fsi.abf`, `17o05028_ic_steps.abf` in github.com/swharden/pyABF (real whole-cell recordings). First current step only, 10,000 points per second | MIT |

## Models (called models on the page)

- **Voltage lab**: Nernst and Goldman equations at 37 degrees.
- **Spike lab**: Hodgkin and Huxley 1952, standard parameters, step 0.01 ms.
- **Synapse lab**: one leaky cell, 15 ms, rest -70, border -55 mV. Sizes were chosen to show the rule.

- **Dose lab**: one compartment with uptake; phenytoin with removal that fills up (450 mg a day, 5 mg/L, 45 L).

- **Find the field**: four model cells after Kuffler 1953 and Hubel and Wiesel 1959, 1962; spikes by chance.

Text: written new. Checked against the OpenStax book and the papers listed in each lecture.

## Added with module 6

- `data/lab/nb_place.json`, `img/co/nb-place.webp`: `linear-track` of github.com/nelpy/example-data (MIT). Place from the video at 10 points per second, 0 to 100% of the track; 6 of 31 cells; the guessed place comes from all 31 cells (Poisson decoder, windows of 0.5 s, learned on four fifths of the run and tested on the last fifth, five times). Median error while running 5.8% of the track, by chance 38%. Script idea: smoothed rate maps, log likelihood, highest value wins.
- **Reward lab**: temporal difference learning, a model. Cocaine after Redish 2004.
- **Learn a movement**: the movements of the user, stored nowhere.
