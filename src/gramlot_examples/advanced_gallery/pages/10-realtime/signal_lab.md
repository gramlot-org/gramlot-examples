# Interactive signal laboratory

Can two waves cancel each other? Set both sources to Sine at 3 Hz and amplitude 0.80. Set A to 0° and B to 180°, with both noise controls at zero. Choose **Sum**. The individual plots still oscillate but the mixed peak rounds to 0.000. Move B back to 0° and the peak reaches 1.600.

## Try it

- Select up to four generators. Changing the count preserves the settings of inactive generators. **Subtract from A** computes A − B − C − D for four inputs. **Multiply** and **Average** also work sample by sample.
- Compare a 16 Hz sine wave with 64 and 512 samples per second. Each window spans one second. The sample rate changes the number of points, independently of the animation speed. Sharp edges are sampled directly and can alias.
- Move the pointer across a trace. All charts follow the same time coordinate. The input scales are fixed at ±1.5. The output rescales to fit the result.
- **Animate** advances the window by one hundredth of a second every 100 ms. Pause to compare traces. Noise is deterministic and repeats with the window.
- Choose a slot and **Save**. Change a waveform or reload the page and choose **Restore**. The three slots live in this browser for the current origin. Restoring pauses the animation and reconstructs the samples from the saved parameters and position.

## How it works

The same generator is mounted at `lab.a` through `lab.d`. Each uses relative paths for its parameters, summary, samples and styling. A formula observes the local parameter Bag. The sampler, clock and cursor group are intentionally shared through `lab.mix.rate`, `lab.offset`, `lab.step` and `lab.cursor`.

The mixer observes the four sample arrays, the active count and the operation. Its result drives both the chart and the absolute peak. Try **Signal remote control** to change the same inputs from a second page.
