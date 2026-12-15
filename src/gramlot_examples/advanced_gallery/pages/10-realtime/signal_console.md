# Signal remote control

Change **A frequency** here and watch the frequency and plot in the laboratory below. Select **Multiply** and compare the reported peak with the mixed signal. The console starts at 5 Hz, zero phase for B and subtraction, so the first connection is visible.

## How it works

The console and the embedded laboratory are two Gramlot pages. Each has its own Data. The iframe copies four explicit paths from the console when it connects and whenever they change.

- `lab.a.params.frequency` sets the first frequency.
- `lab.b.params.phase` sets the second phase.
- `lab.mix.operation` selects the calculation.
- `lab.running` starts or pauses animation.

These inputs travel in one direction. A local edit inside the laboratory stays local until the console sends another change to that path. The return channel is a separate `dataSubscriber` that copies `lab.result.peak` from the iframe into `lab.readback` on this page. The console receives the peak without receiving any sample arrays.
