# Synthesizer

> **What you learn**
>
> Build an instrument from Data: the keyboard writes the held notes, knobs write the sound
> parameters, and one Logic module turns these values into Web Audio. Drawers, a tree and
> two charts complete the workspace.

## Try it

Click a key. The vertical position sets the intensity: the top of the key is soft and the bottom
edge is loud. Hold the button and move up and down to change the intensity of the sounding note.
Drag across the keys to play a glissando.

Click the synthesizer once to give it the keyboard focus. Then play with the computer keys:
`A S D F G H J K L ;` are the white keys from C4, and `W E T Y U O P` are the black keys.
Several keys sound together. Hold Shift to keep the notes sounding: releasing Shift releases them.
Z and X transpose the whole keyboard one octave down or up.

In the Python or JavaScript example, hold **A** while dragging the **Joystick**.
Move left or right for tremolo (pulsing volume), up or down for extra vibrato
(pulsing pitch), or diagonally for both. **Rate Hz** controls both effects.
Release the joystick while holding the note to hear the original sound return.

Choose a sound in the **Sounds** drawer on the left. Open **Sound** on the right to combine three
oscillators, then save the result: it appears under My sounds. Open **Scope** at the bottom to see
the waveform, harmonics and Lissajous figure of the output.

## Data drives the sound

The main container has `datapath="keyboard"`. All paths below are relative to it.

- `.held` contains one node for each held note, for example `n60` for the screen key C4. Its value
  is the intensity, from 1 to 127. The mouse, the computer keys and Shift write this branch.
- `.synth` contains the sound: envelope, filter, vibrato, volume, balance and the three layers under
  `.synth.layers`. The knobs and the oscillator fields bind to these values.
- `.stick` holds the live joystick position outside the saved sound. The native
  `slider2d(point="^.stick", variant="joystick")` writes both coordinates in one Bag.
  The quadratic curve gives fine control near the center. Half travel produces
  25% tremolo on X or 25 extra cents on Y. Both directions use the same depth.
  On release, `returnSpeed=200` and `returnEasing="ease-out"` bring both axes to zero.
- `.transpose` is the Octave knob, from −2 to +2.

The keys light up through their `class` attribute: `^.held.n60:={} ? 'key white on' : 'key white'`.
No handler changes the DOM classes.

## One Logic for three pages

The Python and JavaScript pages include the joystick. The Rust page uses the knobs alone.
All three use the browser logic in `03-synthesizer_aux.js`.

The key and mouse handlers are one line and call a Logic method, for example
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` is the Source node, so the
method writes Data with relative paths. `keyboardPress`, `keyboardGlide` and `keyboardRelease` handle
the mouse; `computerKey` handles the computer keys, Shift and the octave.

The controllers name the other methods with `func`:

- `syncVoices` runs when `.held` changes. It starts one voice for each new note and releases the
  voices whose note left the branch. A changed intensity on a sounding note moves its gain in
  about 15 ms.
- `updateSynth` runs when a sound knob or the joystick moves. It changes the shared audio
  nodes, also while notes sound.
- `listPresets`, `selectSound` and `savePreset` manage the sound library.

`=` reads a value without making it a trigger. `syncVoices` therefore runs for note changes only,
and reads the current sound when a voice starts.

## The audio graph

Each voice mixes its active layers into one envelope. All voices then pass through a low-pass
filter, the volume, a stereo balance, a compressor and an analyser. One low-frequency oscillator drives
both the detune of every voice and the volume gain. At full tremolo the gain swings from
silence to the selected volume. At full vibrato the joystick adds 100 cents to the knob setting. The compressor keeps a chord below clipping.

Browsers start audio only inside a user gesture. The handler methods call `unlockAudio()` first:
it creates the audio context and resumes it when it is suspended.

## Sound library

The **Sounds** drawer is a `tree` on `.library`. `buildLibrary` writes one branch for each factory
category and a My sounds branch for the sounds saved in this browser. The selected path arrives in
`.librarySelection`. `selectSound` writes every value of that sound under `.synth`, and the widgets
follow their bindings. Saved sounds stay in the browser storage of this site.

## Scopes

The Scope drawer follows the last note played. `watchScope` reads the analyser at most every 50 ms
while a note sounds and writes two arrays.

- **Waveform** shows the latest three periods of the note. The window starts where the signal
  crosses zero upwards, so the shape stays still. One sine oscillator shows a sine; Saw shows a
  sawtooth; two detuned oscillators show the beat.
- **Harmonics** shows harmonics 1 to 16 of the note, relative to the strongest one. A sine has one
  bar. A sawtooth has every harmonic, with level 1/n. A square wave has the odd harmonics only.
  Turn Cutoff down to see the filter remove the upper bars.
- **Lissajous** draws the output on X against the same output a quarter period later on Y. A sine
  draws a circle; every other waveform draws its own figure. Two detuned oscillators make the
  figure turn slowly, and vibrato makes it breathe. The SVG `polyline` binds `points` to
  `.scope.lissajous.points`: the Logic writes the points and no handler draws on the DOM.

The three scopes use the highest peak of the current note as their scale. They shrink with the
release and return to 0 in silence.

The waveform uses the uPlot line chart of the microphone example. uPlot draws lines only, so the
harmonics use the ECharts bar chart. The shared Data file sets the series options and the initial
waveform step for all three servers.
