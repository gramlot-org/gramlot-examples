# Real-time

These pages show Data that changes many times per second and the charts that
follow it through ordinary bindings.

- **Streaming sine waves:** a browser timer replaces the oldest of 600 samples
  in a Bag; the shared chart redraws from Data.
- **Microphone analysis:** the browser captures microphone samples on demand
  and updates waveform and spectrum charts. Audio stays in the browser.
- **Synthesizer:** held keys and knobs write Data; one Logic module plays
  the notes with Web Audio and shows the output in the same charts.
  Move the joystick left or right for tremolo and up or down for vibrato.
- **System monitor** (Python galleries with the `system-monitor` extra): the
  server reads CPU, memory, process, disk and network data with psutil and
  delivers it to movable dashboard panels.
